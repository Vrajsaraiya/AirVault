import { useState } from "react";
import { Menu, X, ArrowUpRight, Phone, ChevronDown } from "lucide-react";

function Header({
  logo = "AIRVAULT",
  navigation = [],
  phoneNumber = "",
  callLabel = "Call our team",
  tradeLabel = "Trade enquiries",
  tradeHref = "/contact",
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full">
      {/* Trade announcement strip */}

      {/* Trade announcement strip */}
      <div className="bg-brand-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-xs sm:px-8">
          <div className="flex items-center gap-2">
            <span className="text-brand-amber">✦</span>
            <span className="font-semibold tracking-wide">
              AUSTRALIA-WIDE DISPATCH
            </span>
          </div>

          <p className="text-slate-300">Australia Post & StarTrack</p>
        </div>
      </div>

      {/* Main navigation */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          {/* Brand */}
          <a
            href="/"
            aria-label={`${logo} home`}
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-navy text-brand-amber">
              <span className="text-xl font-black">A</span>
            </span>

            <span>
              <span className="block text-xl font-black tracking-[0.12em] text-brand-navy">
                {logo}
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.22em] text-slate-500">
                HVAC TRADE SUPPLY
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-1 py-2 text-sm font-semibold text-slate-600 transition hover:text-brand-blue"
              >
                {item.label}
                {item.children && <ChevronDown size={14} />}
              </a>
            ))}
          </nav>

          {/* Desktop action */}
          <div className="hidden items-center gap-5 lg:flex">
            {phoneNumber && (
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-2 text-sm font-semibold text-brand-navy"
              >
                <Phone size={17} className="text-brand-blue" />
                {callLabel}
              </a>
            )}

            <a
              href={tradeHref}
              className="inline-flex items-center gap-2 rounded-md bg-brand-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              {tradeLabel}
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="airvault-mobile-menu"
            className="rounded-md border border-slate-200 p-2 text-brand-navy transition hover:bg-slate-100 lg:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div
            id="airvault-mobile-menu"
            className="border-t border-slate-200 bg-white px-5 py-5 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-brand-blue"
                >
                  {item.label}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </nav>

            <a
              href={tradeHref}
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-md bg-brand-blue px-4 py-3 text-sm font-bold text-white"
            >
              {tradeLabel}
              <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
