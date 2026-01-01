import { AppHeader } from '@/components/mobile/AppHeader';
import { FeatureGrid } from '@/components/mobile/FeatureGrid';

export default function ServicesPage() {
  return (
    <div className="min-h-screen pb-20">
      <AppHeader title="Services" showActions={false} />
      
      <main className="space-y-6 mt-2">
        <FeatureGrid title="All Services" showAll />
        
        {/* Additional info section */}
        <section className="px-4">
          <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
            <h3 className="text-sm font-medium text-foreground mb-1">
              Need something else?
            </h3>
            <p className="text-xs text-muted-foreground">
              Contact support if you need access to additional services or have questions.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
