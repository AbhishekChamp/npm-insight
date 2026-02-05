# npm insight

A modern, frontend-only developer tool for exploring npm package metadata, versions, download trends, and health metrics. Built with React, TypeScript, and Tailwind CSS.

![npm-insight-preview](image/README/1770309304928.png)

## Features

- **Instant Package Lookup**: Search any npm package and get immediate results
- **Latest Version Detection**: Reliably resolves the latest version using jsDelivr's API
- **Rich Metadata**: View descriptions, license, author, repository, and publish history
- **Install Commands**: Generate installation commands for npm, yarn, pnpm, and CDN links
- **Download Statistics**: Interactive charts showing weekly and monthly download trends
- **Package Health Score**: Comprehensive scoring based on maintenance, popularity, and quality
- **Version History**: View recent package versions with latest highlighted
- **Search History**: Automatically saves your recent searches to localStorage
- **Export & Share**: Download package data as JSON or copy shareable links
- **Keyboard Shortcuts**: `/` to focus search, `Esc` to clear, arrow keys for history navigation
- **Copy to Clipboard**: One-click copying for versions, install commands, and URLs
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
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Who Can Use This App

### For Developers

- **Before Installing**: Check package health, maintenance status, and download trends before adding dependencies
- **Version Comparison**: Quickly see what's changed between versions
- **Bundle Analysis**: Make informed decisions about package size and impact

### For Tech Leads & Architects

- **Dependency Audits**: Evaluate package maturity, community adoption, and maintenance frequency
- **Security Assessment**: Review package health scores and security status
- **Team Standards**: Ensure team uses well-maintained, popular packages

### For Open Source Maintainers

- **Package Analytics**: Monitor your package's download trends and popularity
- **Health Monitoring**: Track maintenance status and identify areas for improvement
- **Community Insights**: Understand how your package is being used

### For Learning & Research

- **API Integration Examples**: Learn how to integrate multiple public APIs
- **Frontend Patterns**: Study React hooks, caching strategies, and state management
- **UI/UX Design**: Reference for clean, accessible component design

## Build Your Own

This project serves as a foundation for various developer tools. Here are ideas for your own apps:

### Package Management Tools

- **Dependency Visualizer**: Show dependency trees with interactive graphs
- **Security Scanner**: Integrate with Snyk or npm audit for vulnerability reports
- **License Analyzer**: Check license compatibility across your dependencies
- **Package Comparator**: Side-by-side comparison of multiple packages

### Developer Productivity

- **API Explorer**: Generic tool for testing and documenting REST APIs
- **Regex Tester**: Visual regex builder with real-time matching
- **JSON Formatter**: Advanced JSON viewer with filtering and transformation
- **GitHub Stats Dashboard**: Repository analytics and contributor insights

### Content & Data Tools

- **Hacker News Reader**: Custom frontend for HN with better UX
- **Dev.to Client**: Alternative interface for dev.to articles
- **Product Hunt Explorer**: Browse and filter products by category
- **GitHub Trending**: Customizable trending repositories viewer

### Learning Platforms

- **Code Snippet Manager**: Organize and share code snippets
- **Tech Stack Builder**: Curate and share technology stacks
- **Documentation Browser**: Unified interface for multiple doc sources
- **Tutorial Aggregator**: Collect tutorials from multiple platforms

## API Strategy

### Primary: jsDelivr Metadata API

- **Endpoint**: `https://data.jsdelivr.com/v1/package/npm/{package}`
- **Purpose**: Version resolution and tags
- **Advantages**: Fast, reliable, excellent CORS support

### Secondary: npm Registry API

- **Endpoint**: `https://registry.npmjs.org/{package}`
- **Purpose**: Rich metadata (description, repository, license, download stats)
- **Fallback**: App works with jsDelivr data alone if npm registry fails

### Downloads API

- **Endpoint**: `https://api.npmjs.org/downloads/range/{range}/{package}`
- **Purpose**: Download statistics for charts and popularity metrics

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
- **Search History**: localStorage persistence for recent searches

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

## Project Structure

```
src/
├── api/
│   ├── downloads.ts         # Downloads API integration
│   └── packages.ts          # API layer for npm and jsDelivr
├── components/
│   ├── DownloadChart.tsx    # Download statistics visualization
│   ├── ErrorDisplay.tsx     # Error state UI
│   ├── ExportActions.tsx    # Export/share functionality
│   ├── Footer.tsx           # App footer
│   ├── Header.tsx           # Navigation header
│   ├── PackageCard.tsx      # Main package display with install commands
│   ├── PackageHealth.tsx    # Health scoring component
│   ├── SearchHistory.tsx    # Recent searches display
│   ├── SearchInput.tsx      # Search with keyboard shortcuts
│   ├── SecurityDashboard.tsx # Security metrics display
│   ├── Skeletons.tsx        # Loading states
│   ├── EmptyState.tsx       # Initial/empty UI
│   └── VersionHistory.tsx   # Version list component
├── hooks/
│   ├── useCopyToClipboard.ts
│   ├── useExportPackage.ts  # Export functionality
│   ├── usePackageSearch.ts  # Main search hook with TanStack Query
│   └── useSearchHistory.ts  # History management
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

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Copyright (c) 2026 AbhishekChamp

## Connect

- [GitHub](https://github.com/AbhishekChamp)
- [LinkedIn](https://linkedin.com/in/abhishek-versatile-dev)
- [Portfolio](https://coderdeck.in)

---

Built with ❤️ for the JavaScript community
