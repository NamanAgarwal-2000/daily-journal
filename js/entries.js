/**
 * Journal entry helpers — create and normalize entry objects.
 */
const Entries = (function () {
  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function createId() {
    return "entry-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
  }

  function parseTags(raw) {
    if (!raw || !raw.trim()) return [];
    return raw
      .split(",")
      .map(function (tag) {
        return tag.trim().toLowerCase();
      })
      .filter(function (tag) {
        return tag.length > 0;
      });
  }

  /** Support older entries that used `body` instead of `content`. */
  function normalize(entry) {
    return {
      id: entry.id,
      title: entry.title || "",
      date: entry.date || todayISO(),
      content: entry.content || entry.body || "",
      tags: Array.isArray(entry.tags) ? entry.tags : [],
      createdAt: entry.createdAt || new Date().toISOString(),
    };
  }

  function fromForm(formData) {
    const title = formData.title.trim();
    const date = formData.date;
    const content = formData.content.trim();
    const tags = parseTags(formData.tags);

    if (!title || !date || !content) {
      return null;
    }

    return {
      id: createId(),
      title: title,
      date: date,
      content: content,
      tags: tags,
      createdAt: new Date().toISOString(),
    };
  }

  function formatDisplayDate(isoDate) {
    const date = new Date(isoDate + "T12:00:00");
    return date.toLocaleDateString(undefined, {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return {
    todayISO: todayISO,
    parseTags: parseTags,
    normalize: normalize,
    fromForm: fromForm,
    formatDisplayDate: formatDisplayDate,
  };
})();
