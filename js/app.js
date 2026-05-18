/**
 * Daily Journal — wires the entry form to storage and the UI.
 */
(function () {
  const form = document.getElementById("entry-form");
  const titleInput = document.getElementById("entry-title");
  const dateInput = document.getElementById("entry-date");
  const contentInput = document.getElementById("entry-content");
  const tagsInput = document.getElementById("entry-tags");
  const entryList = document.getElementById("entry-list");
  const emptyState = document.getElementById("empty-state");
  const entryCount = document.getElementById("entry-count");

  function refresh() {
    const entries = Storage.getEntries();
    RenderEntries.renderList(entries, entryList, emptyState, entryCount);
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

  dateInput.value = Entries.todayISO();
  form.addEventListener("submit", handleSubmit);
  entryList.addEventListener("click", handleListClick);

  refresh();
})();
