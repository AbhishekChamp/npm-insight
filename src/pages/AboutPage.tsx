import { 
  Zap, 
  Globe, 
  Database, 
  Code, 
  ArrowLeft,
  Layers,
  Palette,
  BarChart3,
  Activity,
  History,
  Keyboard,
  Share2,
  Shield,
  Terminal
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-bg-secondary border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-text-muted hover:text-text-primary 
                       transition-colors duration-200 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Search
          </Link>
          <h1 className="text-3xl font-bold text-text-primary">About This Project</h1>
          <p className="text-text-tertiary mt-2">
            Understanding the architecture, features, and design decisions
          </p>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <Layers className="h-7 w-7 text-accent" />
            Project Overview
          </h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            npm insight is a modern frontend-only developer tool designed to provide comprehensive 
            analytics about npm packages. It demonstrates modern frontend engineering practices 
            including API integration, data visualization, caching strategies, and responsive UI design.
          </p>
          <p className="text-text-secondary leading-relaxed">
            The application is built entirely on the client side, leveraging public APIs 
            that support CORS to avoid the need for a backend server while providing 
            professional-grade insights with beautiful visualizations.
          </p>
        </section>

        {/* Current Features */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
            <BarChart3 className="h-7 w-7 text-gradient-end" />
            Current Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent" />
                Download Trends
              </h3>
              <p className="text-text-tertiary text-sm">
                Interactive area charts showing weekly and monthly download statistics from npm's registry API, 
                helping you understand package popularity over time.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Activity className="h-5 w-5 text-success" />
                Package Health Score
              </h3>
              <p className="text-text-tertiary text-sm">
                Comprehensive scoring system evaluating maintenance frequency, popularity metrics, 
                and overall package quality with detailed breakdowns.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <History className="h-5 w-5 text-warning" />
                Search History
              </h3>
              <p className="text-text-tertiary text-sm">
                Automatically saves your recent package searches to localStorage with 
                quick access and the ability to remove individual items.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Share2 className="h-5 w-5 text-gradient-start" />
                Export & Share
              </h3>
              <p className="text-text-tertiary text-sm">
                Download package data as JSON or generate shareable links with query parameters 
                for easy collaboration with your team.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Keyboard className="h-5 w-5 text-info" />
                Keyboard Shortcuts
              </h3>
              <p className="text-text-tertiary text-sm">
                Power-user features including `/` to focus search, `Esc` to clear, 
                and arrow keys to navigate through search history.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Terminal className="h-5 w-5 text-error" />
                Install Commands
              </h3>
              <p className="text-text-tertiary text-sm">
                One-click copy for npm, yarn, pnpm install commands and CDN URLs 
                with professional package manager icons.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5 text-success" />
                Security Dashboard
              </h3>
              <p className="text-text-tertiary text-sm">
                View security metrics and vulnerability information to make informed 
                decisions about package dependencies.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Code className="h-5 w-5 text-accent" />
                Version History
              </h3>
              <p className="text-text-tertiary text-sm">
                Browse recent package versions with the latest version highlighted 
                and quick access to npm registry details.
              </p>
            </div>
          </div>
        </section>

        {/* API Strategy */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <Database className="h-7 w-7 text-gradient-end" />
            API Strategy
          </h2>
          
          <div className="space-y-4">
            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Zap className="h-5 w-5 text-warning" />
                Primary: jsDelivr Metadata API
              </h3>
              <p className="text-text-tertiary mb-3">
                Used as the primary source for version resolution due to its reliability, 
                speed, and excellent CORS support.
              </p>
              <code className="block p-3 bg-bg-secondary rounded-lg text-sm text-text-secondary font-mono border border-border">
                https://data.jsdelivr.com/v1/package/npm/&#123;package&#125;
              </code>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Code className="h-5 w-5 text-success" />
                Secondary: npm Registry API
              </h3>
              <p className="text-text-tertiary mb-3">
                Used for rich metadata like descriptions, license information, 
                repository URLs, and download statistics.
              </p>
              <code className="block p-3 bg-bg-secondary rounded-lg text-sm text-text-secondary font-mono border border-border">
                https://registry.npmjs.org/&#123;package&#125;
              </code>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-2 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-accent" />
                Downloads API
              </h3>
              <p className="text-text-tertiary mb-3">
                Provides download statistics for creating trend charts and calculating 
                popularity scores.
              </p>
              <code className="block p-3 bg-bg-secondary rounded-lg text-sm text-text-secondary font-mono border border-border">
                https://api.npmjs.org/downloads/range/&#123;range&#125;/&#123;package&#125;
              </code>
            </div>
          </div>
        </section>

        {/* Caching & Performance */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <Activity className="h-7 w-7 text-success" />
            Caching & Performance
          </h2>
          
          <div className="bg-card-bg border border-card-border rounded-xl p-6">
            <ul className="space-y-3 text-text-secondary">
              <li className="flex items-start gap-3">
                <span className="text-accent">•</span>
                <span><strong>TanStack Query:</strong> 5-minute stale time with background refetching keeps data fresh without blocking UI</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent">•</span>
                <span><strong>Request Deduplication:</strong> Automatic prevention of duplicate in-flight requests</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent">•</span>
                <span><strong>Debounced Input:</strong> 300ms delay prevents excessive API calls while typing</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent">•</span>
                <span><strong>Search History:</strong> localStorage persistence for recent searches across sessions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-accent">•</span>
                <span><strong>Request Cancellation:</strong> AbortController cancels outdated requests when search changes</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Theme System */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <Palette className="h-7 w-7 text-accent" />
            Theme System
          </h2>
          
          <div className="bg-card-bg border border-card-border rounded-xl p-6">
            <p className="text-text-secondary mb-4">
              The application features a fully responsive light and dark theme system built with CSS custom properties. 
              The theme automatically detects your system preference and can be toggled manually.
            </p>
            <ul className="space-y-2 text-text-tertiary">
              <li>• Automatic detection of system color scheme preference</li>
              <li>• Persistent theme selection using localStorage</li>
              <li>• Smooth transitions between themes</li>
              <li>• WCAG-compliant color contrasts for accessibility</li>
            </ul>
          </div>
        </section>

        {/* Use Cases */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <Globe className="h-7 w-7 text-gradient-start" />
            Who Can Use This
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2">Developers</h3>
              <p className="text-text-tertiary text-sm">
                Check package health, maintenance status, and download trends before adding dependencies to your projects.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2">Tech Leads</h3>
              <p className="text-text-tertiary text-sm">
                Evaluate package maturity, community adoption, and maintenance frequency for team standards.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2">Open Source Maintainers</h3>
              <p className="text-text-tertiary text-sm">
                Monitor your package's download trends, popularity metrics, and overall health score.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2">Learners</h3>
              <p className="text-text-tertiary text-sm">
                Study modern React patterns, API integration strategies, and responsive UI design techniques.
              </p>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section>
          <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <Code className="h-7 w-7 text-accent" />
            Tech Stack
          </h2>
          
          <div className="flex flex-wrap gap-3">
            {[
              'React 18',
              'TypeScript',
              'Vite',
              'Tailwind CSS v4',
              'TanStack Query',
              'Recharts',
              'React Router',
              'Lucide Icons',
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-bg-tertiary border border-border rounded-lg 
                           text-text-secondary text-sm font-medium hover:border-accent/50 
                           transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
