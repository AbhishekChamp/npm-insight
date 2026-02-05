import { useState } from 'react';
import { Terminal, Check, Copy } from 'lucide-react';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';

type PackageManager = 'npm' | 'yarn' | 'pnpm';

interface InstallCommandGeneratorProps {
  packageName: string;
}

export function InstallCommandGenerator({ packageName }: InstallCommandGeneratorProps) {
  const [selectedPM, setSelectedPM] = useState<PackageManager>('npm');
  const { copied, copy } = useCopyToClipboard();

  const commands: Record<PackageManager, string> = {
    npm: `npm install ${packageName}`,
    yarn: `yarn add ${packageName}`,
    pnpm: `pnpm add ${packageName}`,
  };

  const handleCopy = () => {
    copy(commands[selectedPM]);
  };

  return (
    <div className="bg-card-bg backdrop-blur-sm border border-card-border rounded-2xl p-6 shadow-lg">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 bg-accent/10 rounded-lg">
          <Terminal className="h-5 w-5 text-accent" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary">Install Command</h3>
      </div>

      {/* Package Manager Tabs */}
      <div className="flex gap-2 mb-5">
        {(['npm', 'yarn', 'pnpm'] as PackageManager[]).map((pm) => (
          <button
            key={pm}
            onClick={() => setSelectedPM(pm)}
            className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200
                       ${selectedPM === pm 
                         ? 'bg-accent text-white shadow-lg shadow-accent/30' 
                         : 'bg-bg-tertiary text-text-tertiary hover:text-text-primary hover:bg-border-light'}`}
          >
            {pm}
          </button>
        ))}
      </div>

      {/* Command Display */}
      <div className="relative group">
        <code className="block p-4 bg-bg-secondary rounded-xl text-text-secondary font-mono text-sm 
                        border border-border pr-12 transition-all group-hover:border-accent/50">
          {commands[selectedPM]}
        </code>
        
        <button
          onClick={handleCopy}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 
                     text-text-muted hover:text-text-primary 
                     hover:bg-bg-tertiary rounded-lg transition-all duration-200"
          aria-label="Copy install command"
        >
          {copied ? (
            <Check className="h-4 w-4 text-success" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
