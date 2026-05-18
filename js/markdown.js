/**
 * Tiny Markdown renderer for journal previews.
 * Supports: headings, bold, italic, lists, paragraphs.
 * Not a full Markdown spec — kept simple on purpose.
 */
const Markdown = (function () {
  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render(markdown) {
    if (!markdown) return "";

    const lines = markdown.split("\n");
    const htmlParts = [];
    let inList = false;

    function closeList() {
      if (inList) {
        htmlParts.push("</ul>");
        inList = false;
      }
    }

    function inlineFormat(text) {
      let safe = escapeHtml(text);
      safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      safe = safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
      return safe;
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (line === "") {
        closeList();
        continue;
      }

      if (line.startsWith("### ")) {
        closeList();
        htmlParts.push("<h3>" + inlineFormat(line.slice(4)) + "</h3>");
        continue;
      }

      if (line.startsWith("## ")) {
        closeList();
        htmlParts.push("<h2>" + inlineFormat(line.slice(3)) + "</h2>");
        continue;
      }

      if (line.startsWith("# ")) {
        closeList();
        htmlParts.push("<h1>" + inlineFormat(line.slice(2)) + "</h1>");
        continue;
      }

      if (line.startsWith("- ") || line.startsWith("* ")) {
        if (!inList) {
          htmlParts.push("<ul>");
          inList = true;
        }
        htmlParts.push("<li>" + inlineFormat(line.slice(2)) + "</li>");
        continue;
      }

      closeList();
      htmlParts.push("<p>" + inlineFormat(line) + "</p>");
    }

    closeList();
    return htmlParts.join("");
  }

  return { render: render };
})();
