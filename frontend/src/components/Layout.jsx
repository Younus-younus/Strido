import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Settings } from 'lucide-react';

const LOGO = 'https://customer-assets.emergentagent.com/job_calm-strido/artifacts/5hyoja68_Strido%20logo%20.png';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/session', label: 'Study', icon: BookOpen },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/dashboard" data-testid="nav-logo">
            <img src={LOGO} alt="Strido" className="h-8 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                data-testid={`nav-link-${label.toLowerCase()}`}
                className={`text-sm font-medium transition-colors duration-150 ${
                  location.pathname === path
                    ? 'text-[#8B5CF6]'
                    : 'text-[#6B7280] hover:text-[#374151]'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="pb-20 md:pb-0">{children}</main>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E5E7EB]">
        <div className="flex items-center justify-around h-16">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                data-testid={`mobile-nav-${label.toLowerCase()}`}
                className={`flex flex-col items-center gap-0.5 px-5 py-2 transition-colors duration-150 ${
                  active ? 'text-[#8B5CF6]' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <Icon size={20} strokeWidth={active ? 2 : 1.5} />
                <span className="text-xs font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
