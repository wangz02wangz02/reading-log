import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('navbar links navigate to all pages', async ({ page }) => {
    await page.goto('/');

    // Verify navbar is visible
    await expect(page.locator('nav').first()).toBeVisible();
    await expect(page.locator('nav').first()).toContainText('Reading Log');

    // Navigate to each page and verify it loads
    const pages = [
      { link: 'Shelf', heading: 'My Bookshelf' },
      { link: 'Add Book', heading: 'Add a Book' },
      { link: 'Search', heading: 'Search & Filter' },
      { link: 'Stats', heading: 'Reading Stats' },
      { link: 'Goals', heading: 'Reading Goals' },
      { link: 'Timeline', heading: 'Timeline' },
      { link: 'Dashboard', heading: 'Welcome back' },
    ];

    for (const { link, heading } of pages) {
      await page.getByRole('link', { name: link, exact: true }).click();
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }
  });
});

test.describe('Dashboard', () => {
  test('shows currently reading books from seed data', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Currently Reading')).toBeVisible();
    await expect(page.getByText('Dune').first()).toBeVisible();
    await expect(page.getByText('Norwegian Wood').first()).toBeVisible();
  });

  test('shows reading goal progress', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Reading Goal')).toBeVisible();
    await expect(page.getByText('/ 24 books')).toBeVisible();
  });

  test('shows recent activity', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Recent Activity')).toBeVisible();
    await expect(page.getByText('View all →')).toBeVisible();
  });

  test('shows trending books news section', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Trending Today')).toBeVisible();
  });

  test('has add book button that navigates to form', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: '+ Add Book' }).click();
    await expect(page.getByRole('heading', { name: 'Add a Book' })).toBeVisible();
  });
});

test.describe('Add Book Form', () => {
  test('submits a new book and redirects to shelf', async ({ page }) => {
    await page.goto('/add');

    // Fill out the form
    await page.getByPlaceholder('Enter book title').fill('The Great Gatsby');
    await page.getByPlaceholder('Enter author name').fill('F. Scott Fitzgerald');

    // Select status
    await page.locator('select').first().selectOption('reading');

    // Select genre
    await page.locator('select').nth(1).selectOption('Fiction');

    // Set page count
    await page.getByPlaceholder('0').first().fill('180');

    // Select emoji vibes
    await page.getByTitle('Fire').click();
    await page.getByTitle('Love').click();

    // Select a mood tag
    await page.getByText('🧣 Cozy').click();

    // Add notes
    await page.getByPlaceholder('Your thoughts on the book...').fill('A classic American novel.');

    // Submit
    await page.getByRole('button', { name: 'Add Book' }).click();

    // Should redirect to shelf
    await expect(page.getByRole('heading', { name: 'My Bookshelf' })).toBeVisible();
  });

  test('new book appears on shelf after adding', async ({ page }) => {
    await page.goto('/add');

    await page.getByPlaceholder('Enter book title').fill('Test Book');
    await page.getByPlaceholder('Enter author name').fill('Test Author');
    await page.getByRole('button', { name: 'Add Book' }).click();

    // Verify it appears on the shelf
    await expect(page.getByText('Test Book')).toBeVisible();
  });

  test('requires title and author', async ({ page }) => {
    await page.goto('/add');

    // Try to submit empty form — HTML validation should prevent it
    await page.getByRole('button', { name: 'Add Book' }).click();

    // Should still be on add page
    await expect(page.getByRole('heading', { name: 'Add a Book' })).toBeVisible();
  });
});

test.describe('Bookshelf', () => {
  test('displays books grouped by status', async ({ page }) => {
    await page.goto('/shelf');

    await expect(page.getByText('Currently Reading (2)')).toBeVisible();
    await expect(page.getByText('Finished (2)')).toBeVisible();
    await expect(page.getByText('Want to Read (2)')).toBeVisible();
  });

  test('book spines are clickable and navigate to detail', async ({ page }) => {
    await page.goto('/shelf');

    // Click on Dune spine
    await page.getByRole('link', { name: /Dune/ }).first().click();

    // Should navigate to book detail
    await expect(page.getByRole('heading', { name: 'Dune' })).toBeVisible();
    await expect(page.getByText('Frank Herbert')).toBeVisible();
  });

  test('shows total book count', async ({ page }) => {
    await page.goto('/shelf');

    await expect(page.getByText('6 books in your library')).toBeVisible();
  });
});

test.describe('Book Detail', () => {
  test('shows full book information', async ({ page }) => {
    await page.goto('/book/seed-1');

    await expect(page.getByRole('heading', { name: 'Dune' })).toBeVisible();
    await expect(page.getByText('Frank Herbert')).toBeVisible();
    await expect(page.getByText('Reading', { exact: true })).toBeVisible();
    await expect(page.getByText('Sci-Fi').first()).toBeVisible();
    await expect(page.getByText('Sci-Fi · 412 pages')).toBeVisible();
    await expect(page.getByText('The world-building is incredible')).toBeVisible();
  });

  test('shows progress bar for books being read', async ({ page }) => {
    await page.goto('/book/seed-1');

    await expect(page.getByText('234 / 412 pages')).toBeVisible();
    await expect(page.getByText('Progress')).toBeVisible();
  });

  test('shows related books section', async ({ page }) => {
    await page.goto('/book/seed-1');

    await expect(page.getByText('Related Books')).toBeVisible();
  });

  test('edit button reveals edit form', async ({ page }) => {
    await page.goto('/book/seed-1');

    await page.getByRole('button', { name: 'Edit Book' }).click();

    // Should show edit form with pre-filled values
    await expect(page.locator('input[value="Dune"]')).toBeVisible();
    await expect(page.locator('input[value="Frank Herbert"]')).toBeVisible();
  });

  test('delete button shows confirmation', async ({ page }) => {
    await page.goto('/book/seed-1');

    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByText('Are you sure?')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Yes, delete' })).toBeVisible();
  });

  test('shows 404 for nonexistent book', async ({ page }) => {
    await page.goto('/book/nonexistent-id');

    await expect(page.getByText('Book not found')).toBeVisible();
  });
});

test.describe('Search & Filter', () => {
  test('search filters by title', async ({ page }) => {
    await page.goto('/search');

    await page.getByPlaceholder('Search by title or author...').fill('Dune');

    await expect(page.getByText('1 book found')).toBeVisible();
    await expect(page.getByText('Dune')).toBeVisible();
  });

  test('search filters by author', async ({ page }) => {
    await page.goto('/search');

    await page.getByPlaceholder('Search by title or author...').fill('Murakami');

    await expect(page.getByText('1 book found')).toBeVisible();
    await expect(page.getByText('Norwegian Wood')).toBeVisible();
  });

  test('status filter works', async ({ page }) => {
    await page.goto('/search');

    await page.locator('select').first().selectOption('finished');

    await expect(page.getByText('2 books found')).toBeVisible();
  });

  test('shows all books with no filters', async ({ page }) => {
    await page.goto('/search');

    await expect(page.getByText('6 books found')).toBeVisible();
  });
});

test.describe('Stats', () => {
  test('shows overview cards with correct counts', async ({ page }) => {
    await page.goto('/stats');

    await expect(page.getByText('Total Books')).toBeVisible();
    await expect(page.getByText('Vibe Check')).toBeVisible();
    await expect(page.getByText('By Genre')).toBeVisible();
    await expect(page.getByText('By Status')).toBeVisible();
  });
});

test.describe('Goals', () => {
  test('shows reading goal for current year', async ({ page }) => {
    await page.goto('/goals');

    await expect(page.getByText('2026 Goal')).toBeVisible();
    await expect(page.getByText('/ 24')).toBeVisible();
  });

  test('can edit the goal target', async ({ page }) => {
    await page.goto('/goals');

    await page.getByText('Edit').click();

    const input = page.locator('input[type="number"]');
    await input.fill('30');
    await page.getByRole('button', { name: 'Save Goal' }).click();

    await expect(page.getByText('/ 30')).toBeVisible();
  });
});

test.describe('Timeline', () => {
  test('shows activity entries from seed data', async ({ page }) => {
    await page.goto('/timeline');

    await expect(page.getByRole('heading', { name: 'Timeline' })).toBeVisible();
    // Should have multiple activity entries
    await expect(page.getByText('The Hobbit')).toBeVisible();
    await expect(page.getByText('Dune')).toBeVisible();
  });
});
