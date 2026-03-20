# TrendScope

## Current State
TrendScope is a trend comparison tool that lets users compare two topics side by side. It includes: topic selection, popularity over time chart, Google Trends embed, platform breakdown, insights, and a news feed. Saved comparisons are stored in the backend.

## Requested Changes (Diff)

### Add
- **Shopping / Product Search tab** alongside the existing Trends tab
- **Product search bar** that accepts any product or keyword
- **Best Results panel** showing mock product cards with: product name, platform (Amazon, Walmart, eBay, Best Buy), price, rating, review count, and a "View Deal" button
- **Price Comparison section** — shows the same product across multiple platforms with price ranking (Best Deal badge)
- **Product Wishlist** — users can save/unsave products; saved products appear in a "Saved" tab
- **Product Trend Score** — shows trending popularity for the searched product alongside a sparkline
- Backend: `searchProduct`, `saveProduct`, `getSavedProducts`, `removeProduct` APIs

### Modify
- Navigation: add top tabs or sidebar section to switch between Trends view and Shopping view
- Sidebar: add saved products section below saved comparisons

### Remove
- Nothing removed

## Implementation Plan
1. Update backend with product search/wishlist types and methods
2. Create `ProductSearch` and `ProductResults` frontend components
3. Add tab navigation (Trends | Shopping) to the main dashboard
4. Wire shopping tab with product search, results grid, price comparison table, and wishlist
5. Update Sidebar to show saved products
6. Add hooks for new backend queries
