export const renderMarkdown = (raw: string): string => {
    // --- helpers ---
    const esc = (s: string) =>
      s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
  
    const inline = (s: string): string => {
      // images ![alt](src)
      s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, src) => {
        return `<img src="${esc(src)}" alt="${esc(alt)}">`;
      });
      // links [text](href)
      s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, text, href) => {
        const safeHref = esc(href);
        return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
      });
      // inline code `code`
      s = s.replace(/`([^`]+)`/g, (_m, code) => `<code class="md-code">${esc(code)}</code>`);
      // bold **text** or __text__
      s = s.replace(/(\*\*|__)(.+?)\1/g, (_m, _b, t) => `<strong>${t}</strong>`);
      // italic *text* or _text_
      s = s.replace(/(\*|_)([^*_]+?)\1/g, (_m, _b, t) => `<em>${t}</em>`);
      return s;
    };
  
    // --- state machine over lines ---
    const lines = raw.replace(/\r\n?/g, "\n").split("\n");
  
    let html: string[] = [];
    let inCode = false;
    let codeLang = "";
    let codeBuf: string[] = [];
  
    let inUL = false;
    let inOL = false;
    let inPara = false;
  
    const closeLists = () => {
      if (inUL) {
        html.push("</ul>");
        inUL = false;
      }
      if (inOL) {
        html.push("</ol>");
        inOL = false;
      }
    };
  
    const closePara = () => {
      if (inPara) {
        html.push("</p>");
        inPara = false;
      }
    };
  
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];
  
      // fenced code block ```
      const fence = line.match(/^```(\w+)?\s*$/);
      if (fence) {
        if (!inCode) {
          // open code
          closePara();
          closeLists();
          inCode = true;
          codeLang = fence[1] || "";
          codeBuf = [];
        } else {
          // close code
          const codeHtml =
            `<pre class="md-pre"><code class="md-code-block${codeLang ? " lang-" + esc(codeLang) : ""}">` +
            esc(codeBuf.join("\n")) +
            `</code></pre>`;
          html.push(codeHtml);
          inCode = false;
          codeLang = "";
          codeBuf = [];
        }
        continue;
      }
  
      if (inCode) {
        codeBuf.push(line);
        continue;
      }
  
      // blank line → close paragraph & lists (but not code)
      if (/^\s*$/.test(line)) {
        closePara();
        closeLists();
        continue;
      }
  
      // horizontal rule
      if (/^(\*\s*\*\s*\*|-{3,}|_{3,})\s*$/.test(line)) {
        closePara();
        closeLists();
        html.push("<hr>");
        continue;
      }
  
      // heading #..######
      const h = line.match(/^(#{1,6})\s+(.*)$/);
      if (h) {
        closePara();
        closeLists();
        const level = h[1].length;
        const text = h[2].trim();
        const cls =
          level === 1
            ? ' class="lesson-title"'
            : level === 2
            ? ' class="lesson-subtitle"'
            : level === 3
            ? ' class="lesson-heading"'
            : "";
        html.push(`<h${level}${cls}>${inline(esc(text))}</h${level}>`);
        continue;
      }
  
      // blockquote
      const bq = line.match(/^>\s?(.*)$/);
      if (bq) {
        closePara();
        closeLists();
        html.push(`<blockquote class="md-quote">${inline(esc(bq[1]))}</blockquote>`);
        continue;
      }
  
      // ordered list: "1. text"
      const ol = line.match(/^\s*\d+\.\s+(.*)$/);
      if (ol) {
        closePara();
        if (inUL) {
          html.push("</ul>");
          inUL = false;
        }
        if (!inOL) {
          html.push('<ol class="md-ol">');
          inOL = true;
        }
        html.push(`<li>${inline(esc(ol[1]))}</li>`);
        continue;
      }
  
      // unordered list: "- text" or "* text"
      const ul = line.match(/^\s*[-*]\s+(.*)$/);
      if (ul) {
        closePara();
        if (inOL) {
          html.push("</ol>");
          inOL = false;
        }
        if (!inUL) {
          html.push('<ul class="md-ul">');
          inUL = true;
        }
        html.push(`<li>${inline(esc(ul[1]))}</li>`);
        continue;
      }
  
      // paragraph (normal text line → accumulate)
      if (!inPara) {
        closeLists();
        html.push('<p class="md-p">');
        inPara = true;
      }
      html.push(inline(esc(line)));
    }
  
    // close any open blocks
    if (inCode) {
      const codeHtml =
        `<pre class="md-pre"><code class="md-code-block${codeLang ? " lang-" + esc(codeLang) : ""}">` +
        esc(codeBuf.join("\n")) +
        `</code></pre>`;
      html.push(codeHtml);
      inCode = false;
    }
    closePara();
    closeLists();
  
    return html.join("\n");
  };
  