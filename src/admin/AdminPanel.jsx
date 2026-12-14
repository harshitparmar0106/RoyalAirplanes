import { useState } from 'react';
import {
  ExternalLink,
  Image,
  LayoutDashboard,
  LogOut,
  Package,
  Plane,
  SlidersHorizontal,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductsTab from './ProductsTab';
import GalleryTab from './GalleryTab';
import SliderTab from './SliderTab';
import SupabaseNotice from './SupabaseNotice';
import ThemeToggle from '../theme/ThemeToggle';
import Seo from '../components/Seo';
import { useProducts } from '../lib/hooks';
import { isSupabaseConfigured } from '../lib/supabase';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'gallery', label: 'Gallery', icon: Image },
  { id: 'slider', label: 'Slider', icon: SlidersHorizontal },
];

function Dashboard({ onTabChange }) {
  const { products } = useProducts();

  const cards = [
    {
      label: 'Products',
      description: 'Add, edit and remove RC models',
      icon: Package,
      tab: 'products',
      count: products.length,
    },
    { label: 'Gallery', description: 'Curate the aviation gallery', icon: Image, tab: 'gallery' },
    { label: 'Slider', description: 'Control the homepage hero', icon: SlidersHorizontal, tab: 'slider' },
  ];

  return (
    <div className="space-y-8">
      {!isSupabaseConfigured && <SupabaseNotice />}

      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Welcome back</h2>
        <p className="mt-1 text-sm text-muted">Manage the Royal Airplanes content from here.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <button
            key={card.tab}
            type="button"
            onClick={() => onTabChange(card.tab)}
            className="group rounded-card border border-line bg-surface p-6 text-left transition-colors hover:border-line-strong hover:bg-surface-2"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent-text">
              <card.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 flex items-center justify-between font-semibold text-ink">
              {card.label}
              {typeof card.count === 'number' && (
                <span className="text-xs font-medium text-muted">{card.count} items</span>
              )}
            </h3>
            <p className="mt-1 text-sm text-muted">{card.description}</p>
          </button>
        ))}
      </div>

      <div className="rounded-panel border border-line bg-surface p-6">
        <h3 className="font-semibold text-ink">Setup guide</h3>
        <ol className="mt-4 space-y-4 text-sm">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-on-accent">
              1
            </span>
            <div>
              <p className="font-medium text-ink">Create a Supabase project</p>
              <p className="mt-0.5 text-muted">
                Go to{' '}
                <a
                  href="https://supabase.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary underline"
                >
                  supabase.com
                </a>{' '}
                and create a free project.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-on-accent">
              2
            </span>
            <div>
              <p className="font-medium text-ink">Run the SQL setup script</p>
              <p className="mt-0.5 text-muted">
                In the Supabase SQL editor, run{' '}
                <code className="rounded bg-surface-2 px-1.5 py-0.5 text-xs text-accent-text">
                  SUPABASE_SETUP.sql
                </code>
                .
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-on-accent">
              3
            </span>
            <div>
              <p className="font-medium text-ink">Add environment variables</p>
              <p className="mt-0.5 text-muted">
                Create a <code className="rounded bg-surface-2 px-1.5 py-0.5 text-xs text-accent-text">.env.local</code>{' '}
                file and add:
              </p>
              <div className="mt-2 space-y-1 font-mono text-xs">
                <div className="rounded-lg bg-surface-2 px-3 py-2 text-accent-text">
                  VITE_SUPABASE_URL = https://your-project.supabase.co
                </div>
                <div className="rounded-lg bg-surface-2 px-3 py-2 text-accent-text">
                  VITE_SUPABASE_ANON_KEY = your-anon-key
                </div>
                <div className="rounded-lg bg-surface-2 px-3 py-2 text-accent-text">
                  VITE_ADMIN_PASSWORD = your-secret-password
                </div>
              </div>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
              <Plane className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-medium text-ink">You are ready</p>
              <p className="mt-0.5 text-muted">
                Open the Products tab to add your first model. The public site switches to the
                database automatically.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}

export default function AdminPanel({ onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Seo title="Admin" description="Royal Airplanes administration." path="/admin" noindex />

      <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Royal Airplanes home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-on-accent">
              <Plane className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-semibold text-ink">Royal Airplanes</span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.16em] text-muted sm:block">
              Admin
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs font-semibold text-muted transition-colors hover:bg-surface-2 hover:text-ink sm:flex"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View site
            </a>
            <button
              type="button"
              onClick={onLogout}
              className="flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs font-semibold text-muted transition-colors hover:border-danger/40 hover:bg-danger/10 hover:text-danger"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        <aside className="hidden w-52 shrink-0 sm:block">
          <nav aria-label="Admin sections" className="sticky top-24 space-y-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-accent/10 text-accent-text'
                    : 'text-muted hover:bg-surface-2 hover:text-ink'
                }`}
              >
                <tab.icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-surface/95 backdrop-blur-xl sm:hidden">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              className={`flex flex-1 flex-col items-center gap-1 py-3 text-[11px] font-medium transition-colors ${
                activeTab === tab.id ? 'text-accent-text' : 'text-muted'
              }`}
            >
              <tab.icon className="h-5 w-5" aria-hidden="true" />
              {tab.label}
            </button>
          ))}
        </div>

        <main className="min-w-0 flex-1 pb-24 sm:pb-0">
          {activeTab === 'dashboard' && <Dashboard onTabChange={setActiveTab} />}
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'gallery' && <GalleryTab />}
          {activeTab === 'slider' && <SliderTab />}
        </main>
      </div>
    </div>
  );
}
