# Task 11-b: Blog Detail View

## Agent: Full-Stack Developer Sub-Agent

## Files Created
1. `/home/z/my-project/src/components/blog/article-data.ts` — Article data file with 3 full articles (1000+ words each), each with multiple sections, tips, quotes, bullet/numbered lists. Real Indonesian academic content about: (1) Tips for writing Chapter 1 of a thesis, (2) Complete SPSS data analysis guide, (3) Thesis defense preparation guide.

2. `/home/z/my-project/src/components/blog/BlogDetailView.tsx` — Full blog detail view component with:
   - Sticky top bar with back button and read time
   - Hero header with gradient overlay, category badge, title, author info
   - Gradient teal→gold divider
   - Rich content rendering: paragraphs, headings, bullet lists, numbered lists, tip boxes (teal border-left), block quotes (gold border-left)
   - Sticky Table of Contents sidebar on desktop (lg:block)
   - Related articles sidebar section
   - Author bio card
   - Social share buttons (WhatsApp, Twitter, Facebook, Copy Link)
   - "Kembali ke Artikel" button that navigates back and scrolls to blog section
   - Mobile-friendly: TOC and related articles shown at bottom on mobile
   - Smooth scroll tracking for active TOC section

## Files Modified
3. `/home/z/my-project/src/types/index.ts` — Added `'blog-detail'` to AppView union type
4. `/home/z/my-project/src/store/app-store.ts` — Added `selectedArticleId: number | null` state field, `setSelectedArticleId` setter, initialized to `null`. VIEW_ORDER already included `'blog-detail'`.
5. `/home/z/my-project/src/components/landing/BlogSection.tsx` — Imported useAppStore, added `handleArticleClick` function, made entire card clickable with cursor-pointer, keyboard accessible (Enter/Space), changed "Baca Selengkapnya" from `<a>` to `<span>`, added `data-blog-section` attribute for scroll-to targeting.
6. `/home/z/my-project/src/app/page.tsx` — Added BlogDetailView import and `case 'blog-detail': return <BlogDetailView />;` in renderView switch.

## Verification
- `bun run lint` passed with zero errors
- Dev server compiled successfully (200 response on /)