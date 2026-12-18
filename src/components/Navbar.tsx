import { ChevronDown } from 'lucide-react';
import logo from '../assets/logo.png';
import { Button } from './ui/button.tsx';

const NAV_ITEMS = [
  { label: 'Features', hasDropdown: true },
  { label: 'Solutions', hasDropdown: false },
  { label: 'Plans', hasDropdown: false },
  { label: 'Learning', hasDropdown: true },
] as const;

export function Navbar() {
  return (
    <header className="relative z-20 w-full">
      <nav
        aria-label="Primary"
        className="flex w-full items-center justify-between px-8 py-5"
      >
        <a href="#" className="inline-flex shrink-0 items-center">
          <img src={logo} alt="Power AI" className="h-8 w-auto" />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-foreground/90 transition-colors duration-200 hover:text-foreground"
            >
              <span>{item.label}</span>
              {item.hasDropdown && (
                <ChevronDown
                  className="h-3.5 w-3.5 text-foreground/70 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
              )}
            </button>
          ))}
        </div>

        <Button variant="heroSecondary" className="rounded-full px-4 py-2">
          Sign Up
        </Button>
      </nav>

      <div
        aria-hidden="true"
        className="mt-[3px] h-px w-full bg-gradient-to-r from-transparent via-foreground/20 to-transparent"
      />
    </header>
  );
}
