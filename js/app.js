/**
 * Daily Journal — wires the entry form, search, storage, and UI.
 */
(function () {
  const form = document.getElementById("entry-form");
  const titleInput = document.getElementById("entry-title");
  const dateInput = document.getElementById("entry-date");
  const contentInput = document.getElementById("entry-content");
  const tagsInput = document.getElementById("entry-tags");
  const searchInput = document.getElementById("search-input");
  const entryList = document.getElementById("entry-list");
  const emptyState = document.getElementById("empty-state");
  const entryCount = document.getElementById("entry-count");

  let searchQuery = "";

  function refresh() {
    const allEntries = Storage.getEntries();
    const filtered = FilterEntries.bySearch(allEntries, searchQuery);

    RenderEntries.renderList(filtered, entryList, emptyState, entryCount, {
      totalCount: allEntries.length,
      searchQuery: searchQuery,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const entry = Entries.fromForm({
      title: titleInput.value,
      date: dateInput.value,
      content: contentInput.value,
      tags: tagsInput.value,
    });

    if (!entry) return;

    Storage.addEntry(entry);
    form.reset();
    dateInput.value = Entries.todayISO();
    refresh();
  }

  function handleListClick(event) {
    const deleteId = event.target.dataset.delete;
    if (!deleteId) return;

    const confirmed = window.confirm("Delete this journal entry?");
    if (!confirmed) return;

    Storage.deleteEntry(deleteId);
    refresh();
  }

  function handleSearchInput() {
    searchQuery = searchInput.value;
    refresh();
  }

  dateInput.value = Entries.todayISO();
  form.addEventListener("submit", handleSubmit);
  entryList.addEventListener("click", handleListClick);
  searchInput.addEventListener("input", handleSearchInput);

  refresh();
})();
