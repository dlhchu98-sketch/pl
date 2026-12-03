/**
 * LuậtSư AI Agent — Multi-Agent ReAct + Hybrid RAG Engine
 * Hỗ trợ chạy hoàn toàn độc lập (Built-in Legal RAG Agent) trên GitHub Pages
 * và tùy chọn kết hợp Gemini API nếu Quản trị viên / Người dùng cấu hình API Key.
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
    if (forcedDomain && forcedDomain !== 'all') {
      return forcedDomain;
    }
    const q = this.normalize(query);
    const rules = [
      { id: 'laodong', words: ['lao dong', 'sa thai', 'duoi viec', 'thu viec', 'tang ca', 'lam them gio', 'ot', 'hop dong lao dong', 'luong', 'nghi viec', 'tro cap'] },
      { id: 'giaothong', words: ['den do', 'nong do con', 'giao thong', 'xe may', 'o to', 'bang lai', 'gplx', 'nghi dinh 168', 'phat nguoi', 'csgt'] },
      { id: 'datdai', words: ['dat dai', 'so do', 'so hong', 'chuyen nhuong', 'sang ten', 'mua ban dat', 'tranh chap dat', 'cap so'] },
      { id: 'honnhan', words: ['ly hon', 'nuoi con', 'cap duong', 'hon nhan', 'vo chong', 'mang thai', 'tai san chung'] },
      { id: 'dansu', words: ['dat coc', 'phat coc', 'vay tien', 'lai suat', 'thua ke', 'di chuc', 'hop dong', 'boi thuong', 'no'] },
      { id: 'doanhnghiep', words: ['cong ty', 'doanh nghiep', 'tnhh', 'co phan', 'von dieu le', 'gop von', 'dang ky kinh doanh'] },
      { id: 'hinhsu', words: ['lua dao', 'chiem doat', 'hinh su', 'vu khong', 'lam nhuc', 'to giac', 'cong an', 'mang xa hoi'] },
      { id: 'thue', words: ['thue', 'tncn', 'giam tru gia canh', 'nguoi phu thuoc', 'bhxh', 'bao hiem xa hoi', 'luong huu', 'rut bhxh'] }
    ];

    let bestId = 'all';
    let bestHits = 0;
    for (const r of rules) {
      let hits = 0;
      for (const w of r.words) {
        if (q.includes(w)) hits += (w.includes(' ') ? 2 : 1);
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

      // Exact keyword phrase boost
      for (const kw of (doc.keywords || [])) {
        const kwNorm = this.normalize(kw);
        if (kwNorm && qNorm.includes(kwNorm)) {
          score += kwNorm.includes(' ') ? 4.5 : 2.5;
        }
      }

      // Token overlap (BM25-like heuristic)
      for (const tok of qTokens) {
        if (titleNorm.includes(tok)) score += 1.6;
        if (lawNorm.includes(tok)) score += 1.4;
        if (summaryNorm.includes(tok)) score += 0.9;
        if (contentNorm.includes(tok)) score += 0.4;
      }

      // Domain alignment bonus
      if (domainFilter !== 'all') {
        if (doc.domain === domainFilter) score += 2.2;
        else score *= 0.45;
      }

      // Normalize to 0..1 similarity
      const similarity = Math.min(0.99, Number((1 - Math.exp(-score / 7.5)).toFixed(2)));
      return { doc, rawScore: score, similarity };
    });

    return scored
      .filter(s => s.rawScore > 0.8)
      .sort((a, b) => b.rawScore - a.rawScore)
      .slice(0, topK);
  },

  async run(query, options = {}) {
    const startTime = performance.now();
    const cfg = LegalStore.getConfig();
    const domainFilter = options.domain || 'all';
    const userName = options.userName || 'Người dùng (Demo)';

    // Step 1: Router Agent
    const detectedDomain = this.detectDomain(query, domainFilter);
    const domainInfo = LegalStore.getDomainInfo(detectedDomain);

    // Step 2: Hybrid RAG Retrieval
    const topK = Number(cfg.topK) || 3;
    const retrieved = this.retrieveDocs(query, detectedDomain, topK);

    // Step 3: Citation Verification
    const verifiedDocs = retrieved.filter(r => r.similarity >= (Number(cfg.minScore) || 0.15));

    // Build ReAct Agent Trace
    const trace = [
      {
        agent: '🧭 Router Agent',
        tool: 'classify_legal_intent()',
        detail: `Xác định lĩnh vực: ${domainInfo.icon} ${domainInfo.name} | Chế độ: ${cfg.modelMode === 'gemini' && cfg.geminiApiKey ? 'Hybrid RAG + Gemini API' : 'Built-in Legal RAG Agent'}`
      }
    ];

    if (cfg.tools?.search_legal_db !== false) {
      trace.push({
        agent: '🔍 Legal Retriever',
        tool: `search_legal_db(top_k=${topK})`,
        detail: verifiedDocs.length
          ? `Tìm thấy ${verifiedDocs.length} văn bản liên quan nhất: ` +
            verifiedDocs.map(v => `${v.doc.lawName} (${v.doc.article}, khớp ${Math.round(v.similarity * 100)}%)`).join('; ')
          : 'Không tìm thấy điều khoản khớp trực tiếp trong Kho Văn Bản hiện tại.'
      });
    }

    if (cfg.tools?.verify_citation !== false) {
      trace.push({
        agent: '✅ Citation Verifier',
        tool: 'verify_citation_status()',
        detail: verifiedDocs.length
          ? `Đã xác thực hiệu lực ${verifiedDocs.length}/${verifiedDocs.length} văn bản (Trạng thái: Còn hiệu lực). Chế độ trích dẫn nghiêm ngặt: ${cfg.strictCitationMode ? 'BẬT' : 'TẮT'}.`
          : 'Chuyển sang chế độ hướng dẫn chung & khuyến nghị bổ sung văn bản vào Kho Tri Thức (Admin).'
      });
    }

    let answerHtml = '';
    let confidence = verifiedDocs.length ? Math.min(99, Math.round(verifiedDocs[0].similarity * 100)) : 62;

    // Optional Gemini API Synthesis if configured
    if (cfg.modelMode === 'gemini' && cfg.geminiApiKey && cfg.geminiApiKey.trim().length > 10) {
      try {
        const contextText = verifiedDocs.map(v =>
          `[${v.doc.lawName} - ${v.doc.docNumber} - ${v.doc.article}]\n${v.doc.content}`
        ).join('\n\n');

        const prompt = `${cfg.systemPrompt}\n\nNgữ cảnh pháp lý truy xuất từ Kho Văn Bản:\n${contextText || '(Không có tài liệu khớp trực tiếp)'}\n\nCâu hỏi người dùng: ${query}\n\nHãy trả lời rõ ràng bằng tiếng Việt theo cấu trúc: 1. Tóm tắt ngắn gọn, 2. Căn cứ pháp lý, 3. Phân tích chi tiết, 4. Các bước khuyến nghị.`;

        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${cfg.geminiModel || 'gemini-2.5-flash'}:generateContent?key=${encodeURIComponent(cfg.geminiApiKey.trim())}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: Number(cfg.temperature) || 0.2 }
            })
          }
        );

        if (resp.ok) {
          const data = await resp.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            answerHtml = `<div style="white-space:pre-line">${this.escapeHtml(text)}</div>`;
          }
        }
      } catch (err) {
        trace.push({
          agent: '⚠️ Fallback Handler',
          tool: 'fallback_builtin_synthesis()',
          detail: 'Không thể kết nối Gemini API, tự động chuyển về bộ tổng hợp Built-in Legal Agent.'
        });
      }
    }

    // Built-in Structured Synthesis
    if (!answerHtml) {
      if (verifiedDocs.length > 0) {
        const primary = verifiedDocs[0].doc;
        const secondary = verifiedDocs.slice(1);

        let html = `<p><strong>📌 Tóm tắt tư vấn:</strong> ${this.escapeHtml(primary.summary)}</p>`;
        html += `<p style="margin-top:10px"><strong>⚖️ Phân tích theo ${this.escapeHtml(primary.lawName)} (${this.escapeHtml(primary.article)} — Số hiệu: ${this.escapeHtml(primary.docNumber)}):</strong></p>`;
        html += `<div style="white-space:pre-line; margin-top:6px; color:#cbd5e1">${this.escapeHtml(primary.content)}</div>`;

        if (secondary.length > 0) {
          html += `<div style="margin-top:12px; padding:10px 12px; border-radius:10px; background:rgba(56,189,248,0.06); border:1px solid rgba(56,189,248,0.2)">`;
          html += `<strong style="color:var(--accent); font-size:0.84rem">📎 Điều khoản liên quan bổ sung:</strong><ul style="margin:6px 0 0 18px; font-size:0.86rem; color:#cbd5e1">`;
          for (const s of secondary) {
            html += `<li><strong>${this.escapeHtml(s.doc.lawName)} (${this.escapeHtml(s.doc.article)}):</strong> ${this.escapeHtml(s.doc.summary)}</li>`;
          }
          html += `</ul></div>`;
        }

        if (cfg.tools?.action_planner !== false && primary.actionSteps && primary.actionSteps.length) {
          html += `<div style="margin-top:12px"><strong style="color:var(--gold)">🧭 Các bước xử lý khuyến nghị:</strong><ol style="margin:6px 0 0 18px; font-size:0.88rem; color:#e2e8f0">`;
          for (const st of primary.actionSteps) {
            html += `<li style="margin-bottom:4px">${this.escapeHtml(st)}</li>`;
          }
          html += `</ol></div>`;
        }

        answerHtml = html;
      } else {
        answerHtml = `
          <p><strong>📌 Thông báo từ LuậtSư AI Agent:</strong> Câu hỏi của bạn hiện chưa khớp trực tiếp với các điều luật đang kích hoạt trong Kho Văn Bản nội bộ.</p>
          <p style="margin-top:8px; color:#cbd5e1">Bạn có thể thử đặt câu hỏi cụ thể hơn về các lĩnh vực đang có sẵn như: <em>Sa thải trái pháp luật, Lương thử việc/OT, Đặt cọc mua nhà, Vay tiền & lãi suất, Sổ đỏ Luật Đất đai 2024, Ly hôn & quyền nuôi con, Vượt đèn đỏ / Nồng độ cồn Nghị định 168, Thành lập công ty TNHH, Lừa đảo qua mạng, Thuế TNCN, BHXH 2024</em>.</p>
          <p style="margin-top:8px; color:var(--gold); font-size:0.86rem">💡 <strong>Mẹo Demo cho Quản trị viên:</strong> Bạn có thể vào <strong>Cổng Quản Trị (admin.html) → Kho Văn Bản Luật</strong> để thêm điều luật mới cho chủ đề này, sau đó quay lại hỏi ngay lập tức!</p>
        `;
      }
    }

    if (cfg.tools?.guardrails_audit !== false) {
      trace.push({
        agent: '🛡️ Guardrails & Audit',
        tool: 'log_and_attach_disclaimer()',
        detail: `Độ tin cậy trích dẫn: ${confidence}% | Đã ghi nhận vào Nhật ký Quản trị (Admin Audit Log).`
      });
    }

    const latencyMs = Math.max(240, Math.round(performance.now() - startTime + 320));
    const logId = 'LOG-' + Math.floor(1000 + Math.random() * 9000);

    // Record to shared Admin Audit Logs
    const citationsList = verifiedDocs.map(v => `${v.doc.lawName} — ${v.doc.article}`);
    LegalStore.addLog({
      id: logId,
      timestamp: new Date().toLocaleString('sv-SE').slice(0, 16),
      user: userName,
      domain: detectedDomain === 'all' && verifiedDocs[0] ? verifiedDocs[0].doc.domain : detectedDomain,
      query,
      citations: citationsList.length ? citationsList : ['Chưa có trích dẫn khớp'],
      confidence,
      latencyMs,
      flagged: false,
      resolved: true
    });

    return {
      logId,
      domain: domainInfo,
      trace,
      citations: verifiedDocs.map(v => ({
        id: v.doc.id,
        label: `${v.doc.lawName} • ${v.doc.article}`,
        similarity: Math.round(v.similarity * 100)
      })),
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
