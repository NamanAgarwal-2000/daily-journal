/**
 * Renders journal entries into the page.
 */
const RenderEntries = (function () {
  function escapeHtml(text) {
    const el = document.createElement("div");
    el.textContent = text;
    return el.innerHTML;
  }

  function renderTagList(tags) {
    if (!tags || tags.length === 0) return "";

    return tags
      .map(function (tag) {
        return '<span class="tag">' + escapeHtml(tag) + "</span>";
      })
      .join("");
  }

  function createCard(entry) {
    const li = document.createElement("li");
    li.className = "entry-card";
    li.dataset.id = entry.id;

    const tagsHtml =
      entry.tags && entry.tags.length
        ? '<div class="entry-card__tags">' + renderTagList(entry.tags) + "</div>"
        : "";

    li.innerHTML =
      '<div class="entry-card__header">' +
      '<h3 class="entry-card__title">' +
      escapeHtml(entry.title) +
      "</h3>" +
      '<p class="entry-card__date">' +
      Entries.formatDisplayDate(entry.date) +
      "</p>" +
      "</div>" +
      tagsHtml +
      '<div class="entry-card__body">' +
      Markdown.render(entry.content) +
      "</div>" +
      '<div class="entry-card__actions">' +
      '<button type="button" class="btn btn--danger" data-delete="' +
      escapeHtml(entry.id) +
      '">Delete</button>' +
      "</div>";

    return li;
  }

  function renderList(entries, listElement, emptyElement, countElement) {
    listElement.innerHTML = "";

    entries.forEach(function (entry) {
      listElement.appendChild(createCard(Entries.normalize(entry)));
    });

    const total = entries.length;
    countElement.textContent = total + (total === 1 ? " entry" : " entries");
    emptyElement.hidden = total > 0;
  }

  return {
    renderList: renderList,
  };
})();
