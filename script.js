const rawBooks = [
  { title: "Atomic Habits", author: "James Clear", id: "LB-1001", status: "Available", palette: ["#3b7a73", "#9ad0c2"] },
  { title: "Artificial Intelligence: A Modern Approach", author: "Stuart Russell", id: "LB-1002", status: "Issued", palette: ["#223a5e", "#7fb0ff"] },
  { title: "Clean Architecture", author: "Robert C. Martin", id: "LB-1003", status: "Available", palette: ["#734f96", "#d4b8ff"] },
  { title: "Clean Code", author: "Robert C. Martin", id: "LB-1004", status: "Issued", palette: ["#3a6751", "#b8dbc9"] },
  { title: "Computer Networks", author: "Andrew S. Tanenbaum", id: "LB-1005", status: "Available", palette: ["#1f5d7a", "#96d7f3"] },
  { title: "Data Science from Scratch", author: "Joel Grus", id: "LB-1006", status: "Available", palette: ["#985028", "#f1bb78"] },
  { title: "Data Structures and Algorithms in Java", author: "Robert Lafore", id: "LB-1007", status: "Issued", palette: ["#7a3247", "#f0a5bc"] },
  { title: "Database System Concepts", author: "Abraham Silberschatz", id: "LB-1008", status: "Available", palette: ["#4d5b8f", "#b7c3ff"] },
  { title: "Deep Work", author: "Cal Newport", id: "LB-1009", status: "Available", palette: ["#2f5061", "#8fc5df"] },
  { title: "Design Patterns", author: "Erich Gamma", id: "LB-1010", status: "Issued", palette: ["#6e5e2b", "#dbc56c"] },
  { title: "Effective Java", author: "Joshua Bloch", id: "LB-1011", status: "Available", palette: ["#8a3d32", "#efb19b"] },
  { title: "Eloquent JavaScript", author: "Marijn Haverbeke", id: "LB-1012", status: "Available", palette: ["#325e74", "#98cee5"] },
  { title: "Introduction to Algorithms", author: "Thomas H. Cormen", id: "LB-1013", status: "Issued", palette: ["#6052a1", "#b9aef0"] },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", id: "LB-1014", status: "Available", palette: ["#7d5a50", "#f0c8b5"] },
  { title: "The Pragmatic Programmer", author: "Andrew Hunt", id: "LB-1015", status: "Available", palette: ["#285f57", "#a1d7c5"] },
  { title: "To Kill a Mockingbird", author: "Harper Lee", id: "LB-1016", status: "Issued", palette: ["#7b4b69", "#ddacc5"] }
];

const searchInput = document.getElementById("searchInput");
const clearSearchButton = document.getElementById("clearSearch");
const resultCount = document.getElementById("resultCount");
const searchStage = document.getElementById("searchStage");
const searchMeta = document.getElementById("searchMeta");
const activeSearch = document.getElementById("activeSearch");
const totalBooks = document.getElementById("totalBooks");
const availableBooks = document.getElementById("availableBooks");
const issuedBooks = document.getElementById("issuedBooks");
const bookGrid = document.getElementById("bookGrid");
const noResults = document.getElementById("noResults");

const catalog = prepareBooks(rawBooks);
const sortedBooks = mergeSort(catalog, compareBooksByTitle);
const titleLookup = buildTitleLookup(sortedBooks);
const idLookup = buildIdLookup(sortedBooks);
const authorLookup = buildAuthorLookup(sortedBooks);

populateLibraryStats(sortedBooks);
renderCatalog(searchBooks(""));

searchInput.addEventListener("input", handleSearch);
searchInput.addEventListener("keydown", handleSearchEscape);
clearSearchButton.addEventListener("click", clearSearch);

function handleSearch(event) {
  renderCatalog(searchBooks(event.target.value));
}

function handleSearchEscape(event) {
  if (event.key === "Escape" && searchInput.value) {
    clearSearch();
  }
}

function clearSearch() {
  searchInput.value = "";
  renderCatalog(searchBooks(""));
  searchInput.focus();
}

function prepareBooks(books) {
  return books.map((book) => {
    const titleKey = normalizeText(book.title);
    const authorKey = normalizeText(book.author);
    const idKey = collapseKey(book.id);
    const statusKey = normalizeText(book.status);

    return {
      ...book,
      titleKey,
      authorKey,
      idKey,
      statusKey,
      mapKey: titleKey,
      statusClass: statusKey,
      coverImage: createCoverDataUrl(book.title, book.author, book.palette)
    };
  });
}

function normalizeText(value) {
  return String(value).trim().toLowerCase().replace(/\s+/g, " ");
}

function collapseKey(value) {
  return normalizeText(value).replace(/[^a-z0-9]/g, "");
}

function createSearchTokens(query) {
  return [...new Set(normalizeText(query).split(" ").filter(Boolean))].sort((left, right) => right.length - left.length);
}

function buildTitleLookup(books) {
  const lookup = new Map();

  books.forEach((book) => {
    lookup.set(book.mapKey, book);
  });

  return lookup;
}

function buildIdLookup(books) {
  const lookup = new Map();

  books.forEach((book) => {
    lookup.set(book.idKey, book);
  });

  return lookup;
}

function buildAuthorLookup(books) {
  const lookup = new Map();

  books.forEach((book) => {
    const currentBooks = lookup.get(book.authorKey) ?? [];
    currentBooks.push(book);
    lookup.set(book.authorKey, currentBooks);
  });

  return lookup;
}

function populateLibraryStats(books) {
  totalBooks.textContent = books.length;
  availableBooks.textContent = books.filter((book) => book.status === "Available").length;
  issuedBooks.textContent = books.filter((book) => book.status === "Issued").length;
}

// Merge sort is used to keep the catalog ordered and to rank search results.
function mergeSort(items, compareFn) {
  if (items.length <= 1) {
    return [...items];
  }

  const middle = Math.floor(items.length / 2);
  const left = mergeSort(items.slice(0, middle), compareFn);
  const right = mergeSort(items.slice(middle), compareFn);

  return merge(left, right, compareFn);
}

function merge(left, right, compareFn) {
  const merged = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < left.length && rightIndex < right.length) {
    if (compareFn(left[leftIndex], right[rightIndex]) <= 0) {
      merged.push(left[leftIndex]);
      leftIndex += 1;
    } else {
      merged.push(right[rightIndex]);
      rightIndex += 1;
    }
  }

  return merged
    .concat(left.slice(leftIndex))
    .concat(right.slice(rightIndex));
}

function compareBooksByTitle(left, right) {
  return left.titleKey.localeCompare(right.titleKey);
}

function compareRankedMatches(left, right) {
  if (left.score !== right.score) {
    return right.score - left.score;
  }

  return compareBooksByTitle(left.book, right.book);
}

// Binary search verifies exact title matches on the already-sorted catalog.
function binarySearchByTitle(books, targetTitle) {
  let low = 0;
  let high = books.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    const middleTitle = books[middle].titleKey;

    if (middleTitle === targetTitle) {
      return { book: books[middle], index: middle };
    }

    if (middleTitle < targetTitle) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return null;
}

// Linear search scans the catalog for partial matches and scores them for cleaner ranking.
function linearSearchBooks(books, query) {
  const compactQuery = collapseKey(query);
  const tokens = createSearchTokens(query);
  const scoredMatches = books
    .map((book) => ({ book, score: calculateMatchScore(book, query, compactQuery, tokens) }))
    .filter((match) => match.score > 0);

  return mergeSort(scoredMatches, compareRankedMatches).map((match) => match.book);
}

function calculateMatchScore(book, query, compactQuery, tokens) {
  let score = 0;
  let matchedTokens = 0;

  if (book.titleKey.startsWith(query)) {
    score += 120;
  } else if (book.titleKey.includes(query)) {
    score += 90;
  }

  if (book.authorKey.startsWith(query)) {
    score += 80;
  } else if (book.authorKey.includes(query)) {
    score += 62;
  }

  if (book.idKey.startsWith(compactQuery)) {
    score += 78;
  } else if (book.idKey.includes(compactQuery)) {
    score += 54;
  }

  if (book.statusKey.includes(query)) {
    score += 26;
  }

  tokens.forEach((token) => {
    if (book.titleKey.includes(token)) {
      score += 14;
      matchedTokens += 1;
      return;
    }

    if (book.authorKey.includes(token)) {
      score += 11;
      matchedTokens += 1;
      return;
    }

    if (book.idKey.includes(collapseKey(token))) {
      score += 9;
      matchedTokens += 1;
      return;
    }

    if (book.statusKey.includes(token)) {
      score += 5;
      matchedTokens += 1;
    }
  });

  if (matchedTokens === tokens.length && tokens.length > 1) {
    score += 18;
  }

  return score;
}

function searchBooks(rawQuery) {
  const query = String(rawQuery).trim();

  if (!query) {
    return {
      books: sortedBooks,
      query: "",
      stage: "Catalog View",
      message: "Catalog sorted with merge sort and displayed in alphabetical order."
    };
  }

  const normalizedQuery = normalizeText(query);
  const compactQuery = collapseKey(query);
  const hashMatch = titleLookup.get(normalizedQuery);

  if (hashMatch) {
    const binaryMatch = binarySearchByTitle(sortedBooks, normalizedQuery);
    const position = binaryMatch ? binaryMatch.index + 1 : null;

    return {
      books: [hashMatch],
      query,
      stage: "Hash Map Match",
      message: position
        ? `Exact title found instantly from the hash table and verified with binary search at position ${position}.`
        : "Exact title found instantly from the hash table."
    };
  }

  const idMatch = idLookup.get(compactQuery);

  if (idMatch) {
    return {
      books: [idMatch],
      query,
      stage: "ID Lookup Match",
      message: "Exact book ID found immediately using a fast indexed lookup."
    };
  }

  const binaryMatch = binarySearchByTitle(sortedBooks, normalizedQuery);

  if (binaryMatch) {
    return {
      books: [binaryMatch.book],
      query,
      stage: "Binary Search Match",
      message: `Exact title found with binary search at sorted position ${binaryMatch.index + 1}.`
    };
  }

  const authorMatches = authorLookup.get(normalizedQuery);

  if (authorMatches) {
    return {
      books: authorMatches,
      query,
      stage: "Author Index Match",
      message: `Exact author match found. Showing ${authorMatches.length} book${authorMatches.length === 1 ? "" : "s"} by ${authorMatches[0].author}.`
    };
  }

  const partialMatches = linearSearchBooks(sortedBooks, normalizedQuery);

  if (partialMatches.length) {
    return {
      books: partialMatches,
      query,
      stage: "Linear Search Match",
      message: `No exact lookup matched, so ranked partial results were returned using linear substring search.`
    };
  }

  return {
    books: [],
    query,
    stage: "No Match",
    message: "No title, author, status, or book ID matched this query."
  };
}

function renderCatalog({ books, query, stage, message }) {
  resultCount.textContent = `${books.length} ${books.length === 1 ? "book" : "books"} found`;
  searchStage.textContent = stage;
  searchMeta.textContent = message;
  noResults.classList.toggle("hidden", books.length > 0);
  clearSearchButton.classList.toggle("hidden", !query);

  if (query) {
    activeSearch.textContent = `Search: "${query}"`;
    activeSearch.classList.remove("hidden");
  } else {
    activeSearch.textContent = "";
    activeSearch.classList.add("hidden");
  }

  if (!books.length) {
    bookGrid.innerHTML = "";
    return;
  }

  bookGrid.innerHTML = books
    .map((book, index) => createBookCardMarkup(book, query, index))
    .join("");
}

function createBookCardMarkup(book, query, index) {
  return `
    <article class="book-card" style="--delay: ${index * 60}ms" aria-label="${escapeHtml(book.title)} by ${escapeHtml(book.author)}">
      <div class="book-cover-wrap">
        <img class="book-cover" src="${book.coverImage}" alt="Cover for ${escapeHtml(book.title)}" loading="lazy">
      </div>
      <div class="book-content">
        <h3 class="book-title">${highlightMatch(book.title, query)}</h3>
        <p class="book-author">${highlightMatch(book.author, query)}</p>
        <div class="book-details">
          <p class="book-detail"><strong>Book ID:</strong> ${highlightIdMatch(book.id, query)}</p>
          <p class="book-detail"><strong>Status:</strong> ${highlightMatch(book.status, query)}</p>
        </div>
        <div class="book-footer">
          <span class="book-id">${escapeHtml(book.id)}</span>
          <span class="status-badge ${book.statusClass}">${escapeHtml(book.status)}</span>
        </div>
      </div>
    </article>
  `;
}

function highlightIdMatch(text, query) {
  const safeText = String(text);
  const compactQuery = collapseKey(query);

  if (!compactQuery) {
    return escapeHtml(safeText);
  }

  return collapseKey(safeText).includes(compactQuery)
    ? `<mark>${escapeHtml(safeText)}</mark>`
    : highlightMatch(safeText, query);
}

function highlightMatch(text, query) {
  const safeText = String(text);
  const tokens = createSearchTokens(query);

  if (!tokens.length) {
    return escapeHtml(safeText);
  }

  const expression = new RegExp(`(${tokens.map(escapeRegex).join("|")})`, "ig");
  return safeText
    .split(expression)
    .map((part, index) => (index % 2 === 1 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)))
    .join("");
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    };

    return replacements[character];
  });
}

function createCoverDataUrl(title, author, palette) {
  const [startColor, endColor] = palette;
  const initials = title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const titleLines = splitTitle(title);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320">
      <defs>
        <linearGradient id="coverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${startColor}" />
          <stop offset="100%" stop-color="${endColor}" />
        </linearGradient>
      </defs>
      <rect width="240" height="320" rx="24" fill="url(#coverGradient)" />
      <rect x="18" y="18" width="204" height="284" rx="18" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.24)" />
      <circle cx="188" cy="54" r="28" fill="rgba(255,255,255,0.15)" />
      <text x="28" y="84" fill="#ffffff" font-family="Newsreader, Georgia, serif" font-size="34" font-weight="700">${initials}</text>
      <text x="28" y="146" fill="#ffffff" font-family="Manrope, Arial, sans-serif" font-size="22" font-weight="700">
        ${titleLines.map((line, lineIndex) => `<tspan x="28" dy="${lineIndex === 0 ? 0 : 28}">${escapeXml(line)}</tspan>`).join("")}
      </text>
      <text x="28" y="258" fill="rgba(255,255,255,0.86)" font-family="Manrope, Arial, sans-serif" font-size="15">${escapeXml(author)}</text>
      <text x="28" y="284" fill="rgba(255,255,255,0.72)" font-family="Manrope, Arial, sans-serif" font-size="13">Library Edition</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function splitTitle(title) {
  const words = title.split(" ");
  const lines = [];
  let currentLine = "";

  words.forEach((word) => {
    const nextLine = currentLine ? `${currentLine} ${word}` : word;

    if (nextLine.length <= 17) {
      currentLine = nextLine;
      return;
    }

    if (currentLine) {
      lines.push(currentLine);
    }

    currentLine = word;
  });

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines.slice(0, 3);
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
