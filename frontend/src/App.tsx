import LinkGrid from './components/LinkGrid';
import { Toaster } from '@/components/ui/sonner';

export default function App() {
  return (
    <div className="min-h-screen bg-app-bg flex flex-col">
      <header className="flex items-center gap-3 px-5 pt-8 pb-4">
        <img
          src="/assets/generated/sandvik-logo-horizontal.dim_512x128.png"
          alt="Sandvik Logo"
          className="h-9 w-auto object-contain"
        />
        <div>
          <h1 className="text-2xl font-display font-bold text-app-title tracking-tight leading-none">
            Sandvik RDM
          </h1>
          <p className="text-xs text-app-subtitle mt-0.5 font-medium tracking-wide uppercase">
            Your quick-access links
          </p>
        </div>
      </header>

      <main className="flex-1 px-4 pb-6 relative">
        {/* Watermark */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <img
            src="/assets/generated/sandvik-logo-horizontal.dim_512x128.png"
            alt=""
            className="w-96 h-auto object-contain opacity-[0.10] select-none"
          />
        </div>

        <LinkGrid />
      </main>

      <footer className="py-4 text-center text-xs text-app-subtitle/60">
        <span>
          Built with{' '}
          <span className="text-accent-amber" aria-label="love">
            ♥
          </span>{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== 'undefined' ? window.location.hostname : 'sandvik-rdm'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-teal hover:underline font-semibold"
          >
            caffeine.ai
          </a>
        </span>
        <span className="ml-2 text-app-subtitle/40">© {new Date().getFullYear()}</span>
      </footer>

      <Toaster richColors position="bottom-center" />
    </div>
  );
}
