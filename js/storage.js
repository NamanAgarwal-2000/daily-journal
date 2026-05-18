/**
 * localStorage helpers for journal entries.
 * Keeps persistence logic separate from UI code.
 */
const Storage = (function () {
  const STORAGE_KEY = "dailyJournalEntries";

  function getEntries() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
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
    entries.unshift(entry);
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

  function replaceAll(entries) {
    saveEntries(entries);
    return entries;
  }

  function clearAll() {
    localStorage.removeItem(STORAGE_KEY);
  }

  return {
    getEntries: getEntries,
    saveEntries: saveEntries,
    addEntry: addEntry,
    deleteEntry: deleteEntry,
    replaceAll: replaceAll,
    clearAll: clearAll,
  };
})();
