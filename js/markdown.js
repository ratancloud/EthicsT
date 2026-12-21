/* ==========================================================================
   Lightweight Markdown-to-HTML Renderer for Study Notes & Quizzes
   ========================================================================== */

(function (global) {
  'use strict';

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function normalizeEscapes(text) {
    return text
      .replace(/\$\\epsilon\$/g, 'ε')
      .replace(/\\\[/g, '[')
      .replace(/\\\]/g, ']')
      .replace(/\\\$/g, '$')
      .replace(/\\\|/g, '|');
  }

  function formatInline(raw) {
    const clean = normalizeEscapes(raw);
    let html = escapeHtml(clean);

    // Inline code first
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

    // Links [text](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, label, href) {
      const safeHref = href.replace(/"/g, '');
      return '<a href="' + safeHref + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
    });

    // Bold **...**
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    // Italic *...*
    html = html.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');

    return html;
  }

  function splitTableRow(line) {
    const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
    const cells = [];
    let current = '';
    for (let i = 0; i < trimmed.length; i++) {
      if (trimmed[i] === '\\' && trimmed[i + 1] === '|') {
        current += '|';
        i++;
      } else if (trimmed[i] === '|') {
        cells.push(current.trim());
        current = '';
      } else {
        current += trimmed[i];
      }
    }
    cells.push(current.trim());
    return cells;
  }

  function isTableSeparator(line) {
    const trimmed = line.trim();
    if (!trimmed.includes('-')) return false;
    const cleaned = trimmed.replace(/\|/g, '').replace(/:/g, '').replace(/-/g, '').trim();
    return cleaned === '';
  }

  function renderMarkdown(markdown, options) {
    const opts = options || {};
    const isQuiz = Boolean(opts.isQuiz);
    const lines = markdown.replace(/\r\n/g, '\n').split('\n');
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Horizontal rule
      if (/^---+$/.test(trimmed)) {
        out.push('<hr />');
        i++;
        continue;
      }

      // Headings ##, ###, ####
      const hMatch = trimmed.match(/^(#{2,4})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const text = hMatch[2].trim();
        const id = slugify(text);
        out.push('<h' + level + ' id="' + id + '">' + formatInline(text) + '</h' + level + '>');
        i++;
        continue;
      }

      // Blockquote
      if (trimmed.startsWith('>')) {
        const quoteLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        out.push('<blockquote><p>' + quoteLines.map(formatInline).join('<br />') + '</p></blockquote>');
        continue;
      }

      // Table (GFM pipe table)
      if (trimmed.startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
        const headers = splitTableRow(trimmed);
        i += 2; // skip header and separator
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        let tbl = '<div class="table-wrap"><table><thead><tr>';
        headers.forEach(function (h) {
          tbl += '<th>' + formatInline(h) + '</th>';
        });
        tbl += '</tr></thead><tbody>';
        rows.forEach(function (r) {
          tbl += '<tr>';
          for (let c = 0; c < headers.length; c++) {
            const val = r[c] !== undefined ? r[c] : '';
            const revealCls = isQuiz && c === headers.length - 1 ? ' class="answer-reveal"' : '';
            tbl += '<td' + revealCls + '>' + formatInline(val) + '</td>';
          }
          tbl += '</tr>';
        });
        tbl += '</tbody></table></div>';
        out.push(tbl);
        continue;
      }

      // Unordered or Ordered List (supports 1-level nesting)
      if (/^(\*|-)\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
        const isOrdered = /^\d+\.\s+/.test(trimmed);
        const listTag = isOrdered ? 'ol' : 'ul';
        let listHtml = '<' + listTag + '>';

        while (i < lines.length) {
          const cur = lines[i];
          const curTrim = cur.trim();
          const indent = cur.length - cur.trimStart().length;

          if (!curTrim) {
            i++;
            break;
          }

          const isUnorderedItem = /^(\*|-)\s+/.test(curTrim);
          const isOrderedItem = /^\d+\.\s+/.test(curTrim);
          if (!isUnorderedItem && !isOrderedItem) break;

          // Nested sub-items (indent >= 2)
          if (indent >= 2) {
            const subTag = isOrderedItem ? 'ol' : 'ul';
            let subHtml = '<' + subTag + '>';
            while (i < lines.length) {
              const sLine = lines[i];
              const sIndent = sLine.length - sLine.trimStart().length;
              const sTrim = sLine.trim();
              if (sIndent < 2 || (!/^(\*|-)\s+/.test(sTrim) && !/^\d+\.\s+/.test(sTrim))) break;
              const sContent = sTrim.replace(/^(\*|-|\d+\.)\s+/, '');
              subHtml += '<li>' + formatInline(sContent) + '</li>';
              i++;
            }
            subHtml += '</' + subTag + '>';
            if (listHtml.endsWith('</li>')) {
              listHtml = listHtml.slice(0, -5) + subHtml + '</li>';
            } else {
              listHtml += '<li>' + subHtml + '</li>';
            }
            continue;
          }

          // Top-level item of same list kind
          if ((isOrdered && !isOrderedItem) || (!isOrdered && !isUnorderedItem)) break;
          const itemText = curTrim.replace(/^(\*|-|\d+\.)\s+/, '');
          const isCorrectLi = isQuiz && (itemText.includes('✅') || (/^\*\*[^*]+\*\*$/.test(itemText) && !itemText.includes('Select')));
          const cls = isCorrectLi ? ' class="is-correct-option"' : '';
          let renderedItem = formatInline(itemText);
          if (isQuiz) {
            renderedItem = renderedItem.replace(/\s*✅/g, ' <span class="answer-reveal">✅</span>');
          }
          listHtml += '<li' + cls + '>' + renderedItem + '</li>';
          i++;
        }

        listHtml += '</' + listTag + '>';
        out.push(listHtml);
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (i < lines.length) {
        const pLine = lines[i];
        const pTrim = pLine.trim();
        if (
          !pTrim ||
          /^---+$/.test(pTrim) ||
          /^#{2,4}\s+/.test(pTrim) ||
          pTrim.startsWith('>') ||
          pTrim.startsWith('|') ||
          /^(\*|-)\s+/.test(pTrim) ||
          /^\d+\.\s+/.test(pTrim)
        ) {
          break;
        }
        paraLines.push(pTrim);
        i++;
      }

      const joined = paraLines.join(' ');
      if (isQuiz && /^\*\*(Correct [Aa]nswer|Correct option|Likely correct answer)/i.test(joined)) {
        out.push('<p class="answer-reveal">' + formatInline(joined) + '</p>');
      } else {
        out.push('<p>' + formatInline(joined) + '</p>');
      }
    }

    return out.join('\n');
  }

  global.NotesMarkdown = {
    render: renderMarkdown,
    slugify: slugify
  };
})(window);
