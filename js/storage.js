/**
 * localStorage helpers for journal entries.
 */
const Storage = (function () {
  const STORAGE_KEY = "dailyJournalEntries";

  function normalizeEntry(entry) {
    return Entries.normalize(entry);
  }

  function getEntries() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeEntry);
    } catch (error) {
      console.warn("Could not read entries:", error);
      return [];
    }
  }

  function saveEntries(entries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }

  function addEntry(entry) {
    const entries = getEntries();
    entries.unshift(normalizeEntry(entry));
    saveEntries(entries);
    return entries;
  }

  function deleteEntry(id) {
    const entries = getEntries().filter(function (item) {
      return item.id !== id;
    });
    saveEntries(entries);
    return entries;
  }

  return {
    getEntries: getEntries,
    addEntry: addEntry,
    deleteEntry: deleteEntry,
  };
})();
