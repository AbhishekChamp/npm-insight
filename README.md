# npm insight

A modern, frontend-only developer tool for exploring npm package metadata, versions, and installation commands. Built with React, TypeScript, and Tailwind CSS.

![1770309304928](image/README/1770309304928.png)

## Features

- **Instant Package Lookup**: Search any npm package and get immediate results
- **Latest Version Detection**: Reliably resolves the latest version using jsDelivr's API
- **Rich Metadata**: View descriptions, license, author, and publish history
- **Install Commands**: Generate installation commands for npm, yarn, and pnpm
- **CDN Links**: Get jsDelivr CDN URLs for any package version
- **Version History**: View recent package versions with latest highlighted
- **Copy to Clipboard**: One-click copying for versions and install commands
- **Responsive Design**: Fully functional on mobile and desktop
- **Debounced Search**: Prevents excessive API calls while typing
- **Smart Caching**: TanStack Query provides intelligent request caching
- **Error Handling**: Graceful handling of network errors, 404s, and API failures

## Tech Stack

- **Framework**: React 18 with TypeScript (strict mode)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Package Manager**: pnpm

## API Strategy

### Primary: jsDelivr Metadata API

- **Endpoint**: `https://data.jsdelivr.com/v1/package/npm/{package}`
- **Purpose**: Version resolution and tags
- **Advantages**: Fast, reliable, excellent CORS support

### Secondary: npm Registry API

- **Endpoint**: `https://registry.npmjs.org/{package}`
- **Purpose**: Rich metadata (description, repository, license)
- **Fallback**: App works with jsDelivr data alone if npm registry fails

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/npm-insight.git
cd npm-insight

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:5173
```

### Building for Production

```bash
# Create optimized build
pnpm build

# Preview production build locally
pnpm preview
```

## Architecture Decisions

### Why Frontend-Only?

- **Cost**: No server infrastructure needed, deployable on static hosting
- **Speed**: No backend latency, direct API calls
- **Simplicity**: Demonstrates API integration skills without backend complexity
- **CORS**: Modern public APIs support CORS, making this viable

### Caching Strategy

- **Client-side caching**: TanStack Query with 5-minute stale time
- **Request deduplication**: Automatic prevention of duplicate in-flight requests
- **Background refetching**: Data stays fresh without blocking UI

### Error Handling

The application handles multiple error scenarios:

- **Package Not Found (404)**: Clear user messaging with search suggestions
- **Network Errors**: Retry functionality with helpful messaging
- **API Unavailable**: Graceful degradation using available data sources
- **Partial Failures**: jsDelivr data displayed even if npm registry fails

### Performance Optimizations

- **Debounced Input**: 300ms delay prevents excessive API calls
- **Request Cancellation**: AbortController cancels outdated requests
- **Skeleton Loaders**: Perceived performance improvement during loading
- **Code Splitting**: Route-based splitting for optimal bundle size

## Tradeoffs

### Limitations

1. **CORS Dependency**: Relies on APIs with proper CORS headers
2. **Rate Limiting**: Subject to public API rate limits without backend proxy
3. **No Server Cache**: Each client fetches independently
4. **Limited Private Packages**: Cannot access private npm packages

### Future Roadmap

- [ ] Package comparison feature
- [ ] Dependency tree visualization
- [ ] Bundle size analysis
- [ ] Download statistics charts
- [ ] Favorite/bookmark packages
- [ ] Search history
- [ ] Dark/light theme toggle
- [ ] PWA support for offline access

## Project Structure

```
src/
├── api/
│   └── packages.ts          # API layer for npm and jsDelivr
├── components/
│   ├── ErrorDisplay.tsx     # Error state UI
│   ├── Footer.tsx           # App footer
│   ├── Header.tsx           # Navigation header
│   ├── InstallCommandGenerator.tsx
│   ├── PackageCard.tsx      # Main package display
│   ├── SearchInput.tsx      # Search with debounce
│   ├── Skeletons.tsx        # Loading states
│   ├── EmptyState.tsx       # Initial/empty UI
│   └── VersionHistory.tsx   # Version list component
├── hooks/
│   ├── useCopyToClipboard.ts
│   └── usePackageSearch.ts  # Main search hook with TanStack Query
├── pages/
│   ├── AboutPage.tsx        # Architecture documentation
│   └── HomePage.tsx         # Main search interface
├── types/
│   └── index.ts             # TypeScript interfaces
├── App.tsx                  # Root with routing
└── main.tsx                 # Entry point
```

## Development Guidelines

### Code Style

- Strict TypeScript with no `any` types
- Functional components with hooks
- Early returns for cleaner conditional logic
- Descriptive variable and function names

### Commit Convention

```
feat: add version history component
fix: handle 404 errors gracefully
docs: update API documentation
refactor: simplify error handling
style: fix formatting in PackageCard
test: add unit tests for API layer
chore: update dependencies
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT © Your Name

## Connect

- [GitHub](https://github.com/AbhishekChamp)
- [LinkedIn](https://linkedin.com/in/abhishek-versatile-dev)
- [Portfolio](https://coderdeck.in)

---

Built with ❤️ for the JavaScript community
