import { 
  Zap, 
  Globe, 
  Database, 
  Code, 
  ArrowLeft,
  Layers,
  Palette,
  BarChart3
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
            Understanding the architecture and design decisions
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

        {/* Features */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <BarChart3 className="h-7 w-7 text-gradient-end" />
            Data Visualizations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Zap className="h-5 w-5 text-accent" />
                Download Trends
              </h3>
              <p className="text-text-tertiary text-sm">
                Interactive area charts showing weekly download statistics from npm's registry API, 
                helping you understand package popularity over time.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border rounded-xl p-6">
              <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
                <Code className="h-5 w-5 text-success" />
                Bundle Size Analysis
              </h3>
              <p className="text-text-tertiary text-sm">
                Visual representation of package size (minified vs gzipped) powered by Bundlephobia, 
                helping you make informed decisions about bundle impact.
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

        {/* Tech Stack */}
        <section>
          <h2 className="text-2xl font-bold text-text-primary mb-4 flex items-center gap-3">
            <Globe className="h-7 w-7 text-accent" />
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
