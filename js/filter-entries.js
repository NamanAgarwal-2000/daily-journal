/**
 * Search and filter logic for journal entries.
 * Matches against title, content, and tags (case-insensitive).
 */
const FilterEntries = (function () {
  function matchesQuery(entry, query) {
    const searchText = query.trim().toLowerCase();
    if (!searchText) return true;

    const normalized = Entries.normalize(entry);

    if (normalized.title.toLowerCase().indexOf(searchText) !== -1) {
      return true;
    }

    if (normalized.content.toLowerCase().indexOf(searchText) !== -1) {
      return true;
    }

    const tagMatch = normalized.tags.some(function (tag) {
      return tag.indexOf(searchText) !== -1;
    });

    return tagMatch;
  }

  function bySearch(entries, query) {
    return entries.filter(function (entry) {
      return matchesQuery(entry, query);
    });
  }

  return {
    matchesQuery: matchesQuery,
    bySearch: bySearch,
  };
})();
