/**
 * Daily Journal — main application logic
 */
(function () {
  const form = document.getElementById("entry-form");
  const titleInput = document.getElementById("entry-title");
  const dateInput = document.getElementById("entry-date");
  const tagsInput = document.getElementById("entry-tags");
  const bodyInput = document.getElementById("entry-body");
  const entryList = document.getElementById("entry-list");
  const emptyState = document.getElementById("empty-state");
  const entryCount = document.getElementById("entry-count");
  const searchInput = document.getElementById("search-input");
  const tagFilter = document.getElementById("tag-filter");
  const loadSampleBtn = document.getElementById("load-sample-btn");
  const clearAllBtn = document.getElementById("clear-all-btn");

  let allEntries = [];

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

  function formatDisplayDate(isoDate) {
    const date = new Date(isoDate + "T12:00:00");
    return date.toLocaleDateString(undefined, {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function getUniqueTags(entries) {
    const tagSet = {};
    entries.forEach(function (entry) {
      (entry.tags || []).forEach(function (tag) {
        tagSet[tag] = true;
      });
    });
    return Object.keys(tagSet).sort();
  }

  function updateTagFilterOptions() {
    const current = tagFilter.value;
    const tags = getUniqueTags(allEntries);

    tagFilter.innerHTML = '<option value="">All tags</option>';
    tags.forEach(function (tag) {
      const option = document.createElement("option");
      option.value = tag;
      option.textContent = tag;
      tagFilter.appendChild(option);
    });

    if (tags.indexOf(current) !== -1) {
      tagFilter.value = current;
    }
  }

  function getFilteredEntries() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedTag = tagFilter.value;

    return allEntries.filter(function (entry) {
      const matchesTag =
        !selectedTag || (entry.tags && entry.tags.indexOf(selectedTag) !== -1);

      if (!matchesTag) return false;

      if (!query) return true;

      const inTitle = entry.title.toLowerCase().indexOf(query) !== -1;
      const inBody = entry.body.toLowerCase().indexOf(query) !== -1;
      const inTags = (entry.tags || []).some(function (tag) {
        return tag.indexOf(query) !== -1;
      });

      return inTitle || inBody || inTags;
    });
  }

  function renderTags(tags) {
    if (!tags || tags.length === 0) return "";
    return tags
      .map(function (tag) {
        return '<span class="tag">' + escapeHtml(tag) + "</span>";
      })
      .join("");
  }

  function escapeHtml(text) {
    const el = document.createElement("div");
    el.textContent = text;
    return el.innerHTML;
  }

  function renderEntryCard(entry) {
    const li = document.createElement("li");
    li.className = "entry-card";
    li.dataset.id = entry.id;

    li.innerHTML =
      '<div class="entry-card__header">' +
      '<h3 class="entry-card__title">' +
      escapeHtml(entry.title) +
      "</h3>" +
      '<p class="entry-card__date">' +
      formatDisplayDate(entry.date) +
      "</p>" +
      "</div>" +
      (entry.tags && entry.tags.length
        ? '<div class="entry-card__tags">' + renderTags(entry.tags) + "</div>"
        : "") +
      '<div class="entry-card__body">' +
      Markdown.render(entry.body) +
      "</div>" +
      '<div class="entry-card__actions">' +
      '<button type="button" class="btn btn--danger" data-delete="' +
      entry.id +
      '">Delete</button>' +
      "</div>";

    return li;
  }

  function renderEntries() {
    const filtered = getFilteredEntries();
    entryList.innerHTML = "";

    filtered.forEach(function (entry) {
      entryList.appendChild(renderEntryCard(entry));
    });

    const total = allEntries.length;
    const shown = filtered.length;

    if (shown === total) {
      entryCount.textContent = total + (total === 1 ? " entry" : " entries");
    } else {
      entryCount.textContent = "Showing " + shown + " of " + total;
    }

    const showEmpty = total === 0 || (shown === 0 && total > 0);
    emptyState.hidden = !showEmpty;

    if (total === 0) {
      emptyState.textContent = "No entries yet. Add your first journal note above.";
    } else if (shown === 0) {
      emptyState.textContent = "No entries match your search or tag filter.";
    }
  }

  function refresh() {
    allEntries = Storage.getEntries();
    updateTagFilterOptions();
    renderEntries();
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const date = dateInput.value;
    const body = bodyInput.value.trim();

    if (!title || !date || !body) return;

    const entry = {
      id: createId(),
      title: title,
      date: date,
      body: body,
      tags: parseTags(tagsInput.value),
      createdAt: new Date().toISOString(),
    };

    Storage.addEntry(entry);
    form.reset();
    dateInput.value = todayISO();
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

  function handleLoadSample() {
    const confirmed = window.confirm(
      "Load sample journal entries? This adds demo data without removing existing entries."
    );
    if (!confirmed) return;

    fetch("data/sample-entries.json")
      .then(function (response) {
        if (!response.ok) throw new Error("Could not load sample data");
        return response.json();
      })
      .then(function (samples) {
        const existing = Storage.getEntries();
        const existingIds = {};
        existing.forEach(function (e) {
          existingIds[e.id] = true;
        });

        const toAdd = samples.filter(function (sample) {
          return !existingIds[sample.id];
        });

        Storage.replaceAll(toAdd.concat(existing));
        refresh();
      })
      .catch(function (error) {
        console.error(error);
        alert("Could not load sample data. Open the app via a local server or file:// may block fetch.");
      });
  }

  function handleClearAll() {
    const confirmed = window.confirm("Delete ALL journal entries? This cannot be undone.");
    if (!confirmed) return;

    Storage.clearAll();
    refresh();
  }

  // --- Init ---
  dateInput.value = todayISO();
  form.addEventListener("submit", handleSubmit);
  entryList.addEventListener("click", handleListClick);
  searchInput.addEventListener("input", renderEntries);
  tagFilter.addEventListener("change", renderEntries);
  loadSampleBtn.addEventListener("click", handleLoadSample);
  clearAllBtn.addEventListener("click", handleClearAll);

  refresh();
})();
