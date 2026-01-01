import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, History, Plus, Wrench, Bug, Sparkles, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChangelogEntry {
  version: string;
  date: string;
  type: 'major' | 'minor' | 'patch';
  changes: {
    type: 'feature' | 'improvement' | 'fix' | 'breaking';
    description: string;
  }[];
}

const changelog: ChangelogEntry[] = [
  {
    version: '1.3.0',
    date: '2026-01-01',
    type: 'minor',
    changes: [
      { type: 'feature', description: 'Added Documentation section with User Manuals, FDD, TDD, and API Docs' },
      { type: 'feature', description: 'Added Changelog page to track version history' },
      { type: 'improvement', description: 'Documentation pages now support PDF download via print dialog' },
    ],
  },
  {
    version: '1.2.0',
    date: '2025-12-28',
    type: 'minor',
    changes: [
      { type: 'feature', description: 'Added separate dark/light mode for CMS (defaults to light)' },
      { type: 'feature', description: 'Added separate dark/light mode for mobile app (follows system preference)' },
      { type: 'fix', description: 'Fixed theme persistence issue when switching between app and CMS' },
      { type: 'improvement', description: 'Theme toggle now shows sun/moon icons for better UX' },
    ],
  },
  {
    version: '1.1.0',
    date: '2025-12-25',
    type: 'minor',
    changes: [
      { type: 'feature', description: 'Added role-based access control (RBAC) for CMS users' },
      { type: 'feature', description: 'Added User Management page for Super Admin' },
      { type: 'feature', description: 'Added Notifications management and in-app notification center' },
      { type: 'improvement', description: 'Sidebar now filters menu items based on user role' },
    ],
  },
  {
    version: '1.0.0',
    date: '2025-12-20',
    type: 'major',
    changes: [
      { type: 'feature', description: 'Initial release of Superapp mobile application' },
      { type: 'feature', description: 'Banner carousel with promotional content management' },
      { type: 'feature', description: 'Feature grid with configurable quick-access icons' },
      { type: 'feature', description: 'News section with rich text editor for articles' },
      { type: 'feature', description: 'Bottom navigation with customizable items' },
      { type: 'feature', description: 'Admin CMS with content management capabilities' },
      { type: 'feature', description: 'PWA support for installable web app experience' },
    ],
  },
  {
    version: '0.9.0',
    date: '2025-12-15',
    type: 'minor',
    changes: [
      { type: 'feature', description: 'Beta release for internal testing' },
      { type: 'feature', description: 'Basic banner and feature management' },
      { type: 'feature', description: 'Admin login with hardcoded credentials' },
      { type: 'breaking', description: 'Data structure changed for features (added actionType field)' },
    ],
  },
];

const changeTypeConfig = {
  feature: { icon: Plus, label: 'New Feature', className: 'bg-green-500/10 text-green-600' },
  improvement: { icon: Sparkles, label: 'Improvement', className: 'bg-blue-500/10 text-blue-600' },
  fix: { icon: Bug, label: 'Bug Fix', className: 'bg-amber-500/10 text-amber-600' },
  breaking: { icon: AlertTriangle, label: 'Breaking Change', className: 'bg-red-500/10 text-red-600' },
};

const versionTypeConfig = {
  major: { label: 'Major Release', className: 'bg-primary text-primary-foreground' },
  minor: { label: 'Minor Release', className: 'bg-blue-500/10 text-blue-600' },
  patch: { label: 'Patch', className: 'bg-muted text-muted-foreground' },
};

export default function ChangelogPage() {
  const handleDownloadPDF = () => {
    const content = document.getElementById('changelog-content');
    if (content) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Changelog - Superapp</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
              h2 { color: #2563eb; margin-top: 30px; }
              .version { margin-bottom: 30px; padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
              .version-header { display: flex; align-items: center; gap: 10px; margin-bottom: 15px; }
              .badge { padding: 2px 8px; border-radius: 4px; font-size: 12px; }
              ul { padding-left: 20px; }
              li { margin-bottom: 8px; }
            </style>
          </head>
          <body>
            ${content.innerHTML}
          </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Changelog</h1>
          <p className="text-muted-foreground">Version history and release notes</p>
        </div>
        <Button onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      {/* Legend */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            {Object.entries(changeTypeConfig).map(([key, config]) => (
              <div key={key} className="flex items-center gap-2">
                <span className={cn('inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium', config.className)}>
                  <config.icon className="w-3 h-3" />
                  {config.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div id="changelog-content" className="space-y-6">
        {changelog.map((entry) => (
          <Card key={entry.version}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <History className="w-5 h-5 text-primary" />
                <span className="text-xl">v{entry.version}</span>
                <span className={cn(
                  'inline-flex px-2 py-1 rounded text-xs font-medium',
                  versionTypeConfig[entry.type].className
                )}>
                  {versionTypeConfig[entry.type].label}
                </span>
                <span className="text-sm text-muted-foreground font-normal ml-auto">
                  {new Date(entry.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {entry.changes.map((change, idx) => {
                  const config = changeTypeConfig[change.type];
                  return (
                    <li key={idx} className="flex items-start gap-3">
                      <span className={cn(
                        'inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium shrink-0 mt-0.5',
                        config.className
                      )}>
                        <config.icon className="w-3 h-3" />
                        {config.label}
                      </span>
                      <span className="text-muted-foreground">{change.description}</span>
                    </li>
                  );
                })}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Footer */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Wrench className="w-4 h-4" />
            <span>This changelog is maintained by the development team. For feature requests or bug reports, please contact support.</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
