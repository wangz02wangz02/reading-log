# Reflection Questions

## 1. What's in your CLAUDE.md? How did your plan shape what Claude built — and how did it evolve as you worked?

My CLAUDE.md has the project overview, tech stack, all 8 pages with their routes and descriptions, the data model (Book, ReadingGoal, ActivityEntry), the style guide, and the key patterns used across the app.

I started by putting Claude in plan mode and it interviewed me about the design — what style I wanted, how ratings should work, what the shelf should look like, what extra pages I wanted. I picked clean & modern, emoji vibes instead of star ratings, a skeuomorphic bookshelf, and said build everything. That plan became the blueprint for the whole project.

As I worked, the plan evolved in a few ways. I originally didn't think about weather-based book suggestions, but Claude proposed mood tags on books that would match to weather conditions, which I thought was cool so I went with it. The design also evolved — I started with a pretty basic white-card look but later pushed Claude to modernize it with glassmorphism (frosted glass cards, gradient backgrounds, gradient buttons). The trending books news section was also added later, pulling from Open Library's API, which wasn't in the original plan.

## 2. Pick one page. Trace the path: what file renders it, what's the route, what components does it use, where does the data come from?

The bookshelf page at `/shelf`.

The file that renders it is `src/app/shelf/page.tsx`. It's a client component that imports `useBooks` from `src/context/BookContext.tsx` to access the book data. It filters the books array into three groups — reading, finished, and want-to-read — and passes each group to a `BookShelf` component (`src/components/books/BookShelf.tsx`).

Each `BookShelf` renders a wooden shelf background using CSS gradients and maps over the books array to render `BookSpine` components (`src/components/books/BookSpine.tsx`). Each spine is a colored rectangle with the book's `coverColor`, width scaled by page count (calculated in `src/lib/utils.ts`), and the title rendered vertically with CSS `writing-mode: vertical-rl`. Clicking a spine is a Next.js `Link` that navigates to `/book/[id]`.

The data comes from React Context — `BookContext` uses `useReducer` with seed data loaded from `src/lib/seed-data.ts` as the initial state. There's no database, so the data lives in memory and resets on page refresh.

## 3. Describe one thing that happened when Claude tested your app with Playwright MCP. How did the build → verify loop change how you worked?

When Claude used the Playwright MCP to test adding a book, it filled out the form on `/add` with "The Great Gatsby" by F. Scott Fitzgerald, selected the fire and love emojis, picked the cozy mood tag, and hit submit. The MCP then took a snapshot of the shelf page and confirmed the book appeared — it showed "7 books in your library" and "Currently Reading (3)" with The Great Gatsby listed as a new spine.

Then Claude navigated to the search page with a fresh page load and searched for "Gatsby" — it returned 0 results. That wasn't a bug though, it actually proved the assignment's point: data lives in memory and disappears on refresh. Searching for "Dune" (seed data) returned 1 result correctly.

The build → verify loop was useful because I didn't have to manually open the browser and click through everything after each change. Claude would build a feature, then immediately use the MCP to open the page, interact with it, and confirm it worked. When the Playwright tests initially had 4 failures (strict mode locator issues where multiple elements matched), Claude could see exactly what went wrong and fix the selectors right away. It made the iteration cycle way faster than manually testing.
