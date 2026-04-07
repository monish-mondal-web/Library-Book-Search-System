# Library Book Search System

A modern, professional frontend project for searching a small digital library catalog using HTML, CSS, and Vanilla JavaScript.

This project was designed to look polished and product-like while also demonstrating core Data Structures and Algorithms concepts in a practical user interface. The system combines a premium ebook-inspired layout with real-time search, exact lookup, ranked partial matching, and responsive book cards.

## Overview

The Library Book Search System is a client-side application that displays a preloaded collection of books and allows users to search by:

- Book title
- Author name
- Book ID
- Availability status

The interface is intentionally clean and professional, with a calm light theme, refined typography, clear spacing, soft shadows, and responsive ebook-style cards.

## Key Features

- Modern, human-centered, professional UI
- Responsive layout for desktop, tablet, and mobile
- Real-time search as the user types
- Highlighted matched text in titles, authors, IDs, and status
- Dynamic result count
- Search method indicator
- Clear search button and `Esc` shortcut
- Clean "No results found" state
- Preloaded dataset of 16 books
- Generated placeholder book covers using inline SVG

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

No external framework is used for the application logic.

## Project Structure

```text
library-search/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

### File Responsibilities

- `index.html`
  Defines the page structure, search area, result sections, statistics cards, and book grid container.

- `style.css`
  Controls the complete visual design, including typography, layout, responsiveness, spacing, cards, hover states, and animations.

- `script.js`
  Stores the book dataset, prepares searchable values, builds lookup structures, performs searching and sorting, and renders results dynamically.

## Dataset

The application preloads 16 books. Each book object contains:

- `title`
- `author`
- `id`
- `status`
- `palette`

During initialization, additional derived fields are created for efficient searching:

- `titleKey`
- `authorKey`
- `idKey`
- `statusKey`
- `mapKey`
- `statusClass`
- `coverImage`

These derived fields help normalize and speed up searching while keeping the UI rendering simple.

## Algorithm Design

This project intentionally demonstrates multiple DAA concepts inside a real frontend application.

### 1. Merge Sort

Merge Sort is used to sort the book catalog alphabetically by title when the page loads.

Why it is used:

- It guarantees `O(n log n)` time complexity
- It works well for educational demonstration
- It avoids relying on built-in sorting for the core catalog ordering

Implementation details:

- `mergeSort(items, compareFn)`
- `merge(left, right, compareFn)`
- `compareBooksByTitle(left, right)`

Use in project:

- Sorts the initial catalog by title
- Sorts ranked partial matches by score and then by title

### 2. Hash Table Lookup

JavaScript `Map` is used as a hash table for fast exact lookups.

Implemented maps:

- `titleLookup`
  Key: normalized lowercase book title
  Value: book object

- `idLookup`
  Key: compact normalized book ID
  Value: book object

- `authorLookup`
  Key: normalized author name
  Value: array of books by that author

Why it is used:

- Exact lookup is close to `O(1)` on average
- Improves search speed for known titles and IDs
- Demonstrates practical hashing in JavaScript

### 3. Binary Search

Binary Search is used to verify exact title matches on the already sorted book array.

Implementation details:

- `binarySearchByTitle(books, targetTitle)`

Why it is used:

- Demonstrates searching on a sorted array
- Has time complexity of `O(log n)`
- Supports the project requirement of showing Binary Search as part of the logic flow

### 4. Linear Search

Linear Search is used as the fallback for partial and keyword-based matching.

Implementation details:

- `linearSearchBooks(books, query)`
- `calculateMatchScore(book, query, compactQuery, tokens)`

How it works:

- Scans every book in the catalog
- Checks title, author, ID, and status
- Assigns a relevance score
- Returns ranked matches

Why it is used:

- Partial search cannot rely on exact lookup
- Useful for substring matching such as `data`, `robert`, or `available`
- Demonstrates a clear fallback search mechanism

### 5. String Matching and Normalization

To improve reliability, the project normalizes user input and searchable values.

Important functions:

- `normalizeText(value)`
  Converts to lowercase, trims spaces, and normalizes repeated spaces

- `collapseKey(value)`
  Removes non-alphanumeric characters after normalization

- `createSearchTokens(query)`
  Splits the query into searchable tokens

Benefits:

- `Clean Code`, `clean code`, and ` clean   code ` behave consistently
- `LB-1006` and `LB1006` both match the same ID
- Matching becomes more user-friendly and realistic

## Search Logic Flow

When the page loads:

1. Raw books are prepared with normalized fields
2. The catalog is sorted using Merge Sort
3. Hash maps for titles, IDs, and authors are built
4. Statistics are displayed
5. The sorted catalog is rendered

When the user types in the search box:

1. The query is normalized
2. The system checks `titleLookup` for an exact title match
3. If not found, it checks `idLookup` for an exact ID match
4. If still not found, it performs Binary Search on the sorted titles
5. If still not found, it checks `authorLookup` for an exact author match
6. If no exact match exists, it performs ranked Linear Search for partial matches
7. Results are rendered and matching text is highlighted

## Search Ranking Strategy

For partial matching, the system does more than a simple substring filter.

The scoring system gives higher priority to:

- Title starts-with matches
- Title includes matches
- Author starts-with matches
- Author includes matches
- ID matches
- Status matches
- Multi-token query coverage

This makes the results feel more relevant and professional than a plain filter.

## Time Complexity Summary

| Operation | Technique | Complexity |
|---|---|---|
| Initial catalog sorting | Merge Sort | `O(n log n)` |
| Exact title lookup | Hash Map (`Map`) | `O(1)` average |
| Exact ID lookup | Hash Map (`Map`) | `O(1)` average |
| Exact author lookup | Hash Map (`Map`) | `O(1)` average |
| Exact title verification | Binary Search | `O(log n)` |
| Partial search | Linear Search | `O(n)` |
| Rendering results | DOM generation | `O(k)` where `k` is number of displayed books |

## UI and UX Design Notes

The project was styled to feel more like a real product interface than a basic academic page.

Design decisions:

- Warm light background for a calm reading-oriented tone
- Editorial typography using `Newsreader` and `Manrope`
- Glass/paper inspired surfaces with soft depth
- Rounded ebook-style cards
- Strong visual hierarchy for title, author, and status
- Clear search-state feedback
- Smooth hover and fade-in interactions
- Fully responsive layout across screen sizes

## Main JavaScript Functions

### Initialization

- `prepareBooks(books)`
- `populateLibraryStats(books)`
- `renderCatalog(searchBooks(""))`

### Search Utilities

- `normalizeText(value)`
- `collapseKey(value)`
- `createSearchTokens(query)`

### Lookup Builders

- `buildTitleLookup(books)`
- `buildIdLookup(books)`
- `buildAuthorLookup(books)`

### Sorting

- `mergeSort(items, compareFn)`
- `merge(left, right, compareFn)`
- `compareBooksByTitle(left, right)`
- `compareRankedMatches(left, right)`

### Searching

- `binarySearchByTitle(books, targetTitle)`
- `linearSearchBooks(books, query)`
- `calculateMatchScore(book, query, compactQuery, tokens)`
- `searchBooks(rawQuery)`

### Rendering

- `renderCatalog({ books, query, stage, message })`
- `createBookCardMarkup(book, query, index)`
- `highlightMatch(text, query)`
- `highlightIdMatch(text, query)`

### UI Actions

- `handleSearch(event)`
- `handleSearchEscape(event)`
- `clearSearch()`

## How to Run

1. Open the `library-search` folder
2. Open `index.html` in a browser

No build tools or package installation are required.

## Sample Search Inputs

- `clean code`
- `robert c. martin`
- `LB-1006`
- `LB1006`
- `data`
- `available`

## Educational Value

This project is suitable for:

- Data Structures and Algorithms demonstrations
- Frontend mini-project submissions
- Portfolio projects
- UI/UX practice using Vanilla JavaScript

It shows how algorithmic thinking can be combined with practical interface design in a small but complete application.

## Possible Future Improvements

- Add category or genre filters
- Add sort toggles for title, author, or status
- Support larger external datasets via JSON
- Add pagination for large catalogs
- Add dark mode
- Add local storage for recent searches

## Conclusion

The Library Book Search System is more than a simple search demo. It combines:

- Professional frontend presentation
- Practical data structures
- Efficient search strategies
- Clean code organization
- Responsive, user-friendly interaction

It is a strong example of how classic algorithms such as Merge Sort, Binary Search, Linear Search, and Hashing can be used in a real UI-based application.
