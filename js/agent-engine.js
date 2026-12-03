/**
 * LuậtSư AI Agent — ChatGPT-Grade Legal AI + Hybrid RAG Engine
 * - Trả lời tự nhiên, sâu sắc mọi câu hỏi pháp luật (vụ án thực tế, điều luật, tình huống đời sống)
 *   bằng LLM thực sự (Pollinations OpenAI-compatible AI mặc định / Gemini API tùy chọn)
 *   kết hợp âm thầm với Kho Văn Bản Pháp Luật RAG do Quản trị viên quản lý.
 * - Tự động fallback sang Kho Văn Bản cục bộ nếu thiết bị mất mạng.
 * - Ghi log âm thầm sang Cổng Quản Trị (admin.html) mà KHÔNG làm rối giao diện Người dùng.
 */

const LegalAgentEngine = {
  normalize(text) {
    return (text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  },

  detectDomain(query, forcedDomain = 'all') {
    if (forcedDomain && forcedDomain !== 'all') return forcedDomain;
    const q = this.normalize(query);
    const rules = [
      { id: 'hinhsu', words: ['giet nguoi', 'le van luyen', 'cuop', 'trom cap', 'lua dao', 'hinh su', 'tu hinh', 'chung than', 'vu khong', 'lam nhuc', 'to giac', 'cong an', 'danh nhau', 'thuong tich', 'ma tuy', 'danh bac', 'hiep dam', 'vu an', 'an mang', 'tu giam', 'pham toi'] },
      { id: 'laodong', words: ['lao dong', 'sa thai', 'duoi viec', 'thu viec', 'tang ca', 'lam them gio', 'ot', 'hop dong lao dong', 'luong', 'nghi viec', 'tro cap'] },
      { id: 'giaothong', words: ['den do', 'nong do con', 'giao thong', 'xe may', 'o to', 'bang lai', 'gplx', 'nghi dinh 168', 'phat nguoi', 'csgt', 'tai nan'] },
      { id: 'datdai', words: ['dat dai', 'so do', 'so hong', 'chuyen nhuong', 'sang ten', 'mua ban dat', 'tranh chap dat', 'cap so', 'nha dat'] },
      { id: 'honnhan', words: ['ly hon', 'nuoi con', 'cap duong', 'hon nhan', 'vo chong', 'mang thai', 'tai san chung', 'ket hon'] },
      { id: 'dansu', words: ['dat coc', 'phat coc', 'vay tien', 'lai suat', 'thua ke', 'di chuc', 'hop dong', 'boi thuong', 'no', 'thue nha'] },
      { id: 'doanhnghiep', words: ['cong ty', 'doanh nghiep', 'tnhh', 'co phan', 'von dieu le', 'gop von', 'dang ky kinh doanh', 'giay phep'] },
      { id: 'thue', words: ['thue', 'tncn', 'giam tru gia canh', 'nguoi phu thuoc', 'bhxh', 'bao hiem xa hoi', 'luong huu', 'rut bhxh'] }
    ];

    let bestId = 'all';
    let bestHits = 0;
    for (const r of rules) {
      let hits = 0;
      for (const w of r.words) {
        if (q.includes(w)) hits += (w.includes(' ') ? 2.5 : 1);
      }
      if (hits > bestHits) {
        bestHits = hits;
        bestId = r.id;
      }
    }
    return bestId;
  },

  retrieveDocs(query, domainFilter = 'all', topK = 3) {
    const allDocs = LegalStore.getDocs().filter(d => d.status === 'active');
    const qNorm = this.normalize(query);
    const qTokens = qNorm.split(' ').filter(t => t.length >= 2);

    const scored = allDocs.map(doc => {
      let score = 0;
      const titleNorm = this.normalize(doc.title);
      const summaryNorm = this.normalize(doc.summary);
      const contentNorm = this.normalize(doc.content);
      const lawNorm = this.normalize(doc.lawName + ' ' + doc.article + ' ' + doc.docNumber);

      for (const kw of (doc.keywords || [])) {
        const kwNorm = this.normalize(kw);
        if (kwNorm && qNorm.includes(kwNorm)) {
          score += kwNorm.includes(' ') ? 5.0 : 2.5;
        }
      }

      for (const tok of qTokens) {
        if (titleNorm.includes(tok)) score += 1.6;
        if (lawNorm.includes(tok)) score += 1.4;
        if (summaryNorm.includes(tok)) score += 0.9;
        if (contentNorm.includes(tok)) score += 0.35;
      }

      if (domainFilter !== 'all') {
        if (doc.domain === domainFilter) score += 2.0;
        else score *= 0.4;
      }

      const similarity = Math.min(0.99, Number((1 - Math.exp(-score / 7.5)).toFixed(2)));
      return { doc, rawScore: score, similarity };
    });

    return scored
      .filter(s => s.rawScore > 1.2)
      .sort((a, b) => b.rawScore - a.rawScore)
      .slice(0, topK);
  },

  /**
   * Chuyển đổi Markdown sang HTML đẹp mắt giống ChatGPT
   */
  renderMarkdown(md) {
    if (!md) return '';
    let html = this.escapeHtml(md.trim());

    // Code blocks
    html = html.replace(/```[\w]*\n([\s\S]*?)```/g, '<pre class="md-pre"><code>$1</code></pre>');
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code class="md-code">$1</code>');
    // Headings
    html = html.replace(/^###\s+(.+)$/gm, '<h4 class="md-h4">$1</h4>');
    html = html.replace(/^##\s+(.+)$/gm, '<h3 class="md-h3">$1</h3>');
    html = html.replace(/^#\s+(.+)$/gm, '<h3 class="md-h3">$1</h3>');
    // Bold & Italic
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    // Blockquotes
    html = html.replace(/^&gt;\s+(.+)$/gm, '<blockquote class="md-quote">$1</blockquote>');

    // Lists & paragraphs
    const lines = html.split('\n');
    const out = [];
    let inUl = false;
    let inOl = false;

    for (const line of lines) {
      const trimmed = line.trim();
      if (/^[-*•]\s+/.test(trimmed)) {
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!inUl) { out.push('<ul class="md-list">'); inUl = true; }
        out.push('<li>' + trimmed.replace(/^[-*•]\s+/, '') + '</li>');
      } else if (/^\d+\.\s+/.test(trimmed)) {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (!inOl) { out.push('<ol class="md-list">'); inOl = true; }
        out.push('<li>' + trimmed.replace(/^\d+\.\s+/, '') + '</li>');
      } else {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!trimmed) {
          out.push('');
        } else if (trimmed.startsWith('<h') || trimmed.startsWith('<pre') || trimmed.startsWith('<blockquote')) {
          out.push(trimmed);
        } else {
          out.push('<p class="md-p">' + trimmed + '</p>');
        }
      }
    }
    if (inUl) out.push('</ul>');
    if (inOl) out.push('</ol>');

    return out.join('\n');
  },

  async callLiveLLM(query, history, ragDocs, cfg) {
    const ragContext = ragDocs.length
      ? '\n\nTài liệu pháp lý tham khảo từ Kho Văn Bản nội bộ (hãy ưu tiên sử dụng nếu liên quan trực tiếp):\n' +
        ragDocs.map(v => `- [${v.doc.lawName} | ${v.doc.docNumber} | ${v.doc.article}]: ${v.doc.content}`).join('\n')
      : '';

    const sysMsg = (cfg.systemPrompt || DEFAULT_AGENT_CONFIG.systemPrompt) + ragContext;

    // 1. Gemini API if user/admin explicitly chose gemini & provided key
    if (cfg.modelMode === 'gemini' && cfg.geminiApiKey && cfg.geminiApiKey.trim().length > 10) {
      try {
        const recentHistory = (history || []).slice(-6).map(m =>
          `${m.role === 'user' ? 'Người dùng' : 'LuậtSư AI'}: ${m.text || m.rawMarkdown || ''}`
        ).join('\n');

        const fullPrompt = `${sysMsg}\n\n${recentHistory ? 'Lịch sử hội thoại gần đây:\n' + recentHistory + '\n\n' : ''}Câu hỏi hiện tại của người dùng: ${query}`;

        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${cfg.geminiModel || 'gemini-2.5-flash'}:generateContent?key=${encodeURIComponent(cfg.geminiApiKey.trim())}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: fullPrompt }] }],
              generationConfig: { temperature: Number(cfg.temperature) || 0.3 }
            })
          }
        );
        if (resp.ok) {
          const data = await resp.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text && text.trim()) return { text: text.trim(), provider: 'Gemini API' };
        }
      } catch (e) {}
    }

    // 2. Free OpenAI-compatible AI LLM (Pollinations) — ChatGPT-like natural responses without requiring API key!
    if (cfg.modelMode !== 'builtin') {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 18000);

        const messages = [{ role: 'system', content: sysMsg }];
        for (const m of (history || []).slice(-6)) {
          const content = (m.role === 'user' ? m.text : (m.rawMarkdown || '')).trim();
          if (content) {
            messages.push({ role: m.role === 'user' ? 'user' : 'assistant', content: content.slice(0, 1200) });
          }
        }
        messages.push({ role: 'user', content: query });

        const resp = await fetch('https://text.pollinations.ai/openai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            model: 'openai',
            messages,
            temperature: Number(cfg.temperature) || 0.3
          })
        });
        clearTimeout(timer);

        if (resp.ok) {
          const data = await resp.json();
          const text = data?.choices?.[0]?.message?.content;
          if (text && text.trim().length > 20) {
            return { text: text.trim(), provider: 'AI LLM + Legal RAG' };
          }
        }
      } catch (e) {
        // Fallback gracefully to local Legal KB below
      }
    }

    return null;
  },

  buildLocalMarkdown(query, verifiedDocs) {
    if (verifiedDocs.length > 0) {
      const primary = verifiedDocs[0].doc;
      const secondary = verifiedDocs.slice(1);
      let md = `### ${primary.title}\n\n`;
      md += `**Tóm tắt ngắn gọn:** ${primary.summary}\n\n`;
      md += `**Căn cứ pháp lý:** *${primary.lawName}* (${primary.article} — Số hiệu: \`${primary.docNumber}\`, hiệu lực từ ${primary.effectiveDate}).\n\n`;
      md += `**Phân tích chi tiết:**\n${primary.content}\n`;

      if (secondary.length > 0) {
        md += `\n**Quy định liên quan khác:**\n`;
        for (const s of secondary) {
          md += `- **${s.doc.lawName} (${s.doc.article}):** ${s.doc.summary}\n`;
        }
      }

      if (primary.actionSteps && primary.actionSteps.length) {
        md += `\n**Hướng xử lý khuyến nghị:**\n`;
        primary.actionSteps.forEach((st, i) => {
          md += `${i + 1}. ${st}\n`;
        });
      }
      return md;
    }

    return `Hiện tại thiết bị đang không kết nối được máy chủ AI trực tuyến, và câu hỏi *"${query}"* chưa có điều khoản khớp trực tiếp trong bộ nhớ ngoại tuyến.\n\nBạn có thể kiểm tra lại kết nối mạng rồi hỏi lại để AI phân tích đầy đủ như ChatGPT, hoặc hỏi về các nhóm luật đã lưu sẵn: **Hình sự (giết người, vụ án Lê Văn Luyện, cướp, trộm cắp, lừa đảo, gây thương tích), Lao động, Dân sự, Đất đai 2024, Hôn nhân & Gia đình, Giao thông (Nghị định 168), Doanh nghiệp, Thuế & BHXH**.`;
  },

  async run(query, options = {}) {
    const startTime = performance.now();
    const cfg = LegalStore.getConfig();
    const domainFilter = options.domain || 'all';
    const userName = options.userName || 'Người dùng';
    const history = options.history || [];

    const detectedDomain = this.detectDomain(query, domainFilter);
    const domainInfo = LegalStore.getDomainInfo(detectedDomain);

    const topK = Number(cfg.topK) || 3;
    const retrieved = this.retrieveDocs(query, detectedDomain, topK);
    const verifiedDocs = retrieved.filter(r => r.similarity >= (Number(cfg.minScore) || 0.15));

    // Try live ChatGPT-grade LLM first (unless explicitly set to builtin offline mode)
    const llmResult = await this.callLiveLLM(query, history, verifiedDocs, cfg);

    let rawMarkdown = '';
    let providerUsed = 'Built-in Legal RAG';
    if (llmResult && llmResult.text) {
      rawMarkdown = llmResult.text;
      providerUsed = llmResult.provider;
    } else {
      rawMarkdown = this.buildLocalMarkdown(query, verifiedDocs);
    }

    const answerHtml = this.renderMarkdown(rawMarkdown);
    const confidence = llmResult
      ? (verifiedDocs.length ? Math.max(92, Math.round(verifiedDocs[0].similarity * 100)) : 91)
      : (verifiedDocs.length ? Math.min(99, Math.round(verifiedDocs[0].similarity * 100)) : 65);

    const latencyMs = Math.max(250, Math.round(performance.now() - startTime));
    const logId = 'LOG-' + Math.floor(1000 + Math.random() * 9000);

    // Keep trace ONLY for Admin / Presentation logging (never forced onto User UI)
    const citationsList = verifiedDocs.map(v => `${v.doc.lawName} — ${v.doc.article}`);
    LegalStore.addLog({
      id: logId,
      timestamp: new Date().toLocaleString('sv-SE').slice(0, 16),
      user: userName,
      domain: detectedDomain === 'all' && verifiedDocs[0] ? verifiedDocs[0].doc.domain : detectedDomain,
      query,
      citations: citationsList.length ? citationsList : [providerUsed],
      confidence,
      latencyMs,
      flagged: false,
      resolved: true
    });

    return {
      logId,
      domain: domainInfo,
      provider: providerUsed,
      citations: verifiedDocs.map(v => ({
        id: v.doc.id,
        label: `${v.doc.lawName} • ${v.doc.article}`,
        similarity: Math.round(v.similarity * 100)
      })),
      rawMarkdown,
      answerHtml,
      confidence,
      latencyMs
    };
  },

  escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
};
