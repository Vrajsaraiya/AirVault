
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Package,
} from "lucide-react";

function Footer({
  logo = "AIRVAULT",
  navigation = [],
  phoneNumber = "",
  email = "",
  abn = "",
  address = "Guildford, NSW 2161, Australia",
  companyName = "Advanced Air Parts Pty Ltd",
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-slate-700/70 bg-[#0B1729] text-white">

      {/* Brand accent */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-blue via-blue-400 to-brand-amber" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Main footer */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-20 lg:py-16">

          {/* Brand section */}
          <div>
            <a
              href="/"
              aria-label={`${logo} home`}
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl font-black text-brand-navy shadow-lg">
                A
              </span>

              <span>
                <span className="block text-2xl font-extrabold tracking-[0.12em]">
                  {logo}
                </span>
                <span className="mt-0.5 block text-[10px] font-bold tracking-[0.24em] text-slate-400">
                  HVAC TRADE SUPPLY
                </span>
              </span>
            </a>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
              Your supply partner for residential, commercial and industrial
              HVAC spare parts. Supporting Australia's HVAC trade with
              dependable product supply.
            </p>

            <div className="mt-6 flex items-start gap-3 text-sm text-slate-300">
              <MapPin
                size={19}
                className="mt-0.5 shrink-0 text-brand-amber"
              />
              <span>{address}</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-white">
              QUICK LINKS
            </h3>

            <ul className="mt-6 space-y-4">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.18em] text-white">
              CONTACT & LOCATION
            </h3>

            <p className="mt-6 text-sm font-semibold text-slate-200">
              {companyName}
            </p>

            <div className="mt-5 space-y-4">
              {phoneNumber && (
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Phone size={17} className="text-brand-amber" />
                  {phoneNumber}
                </a>
              )}

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Mail size={17} className="text-brand-amber" />
                  {email}
                </a>
              )}

              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Package size={17} className="text-brand-amber" />
                HVAC trade supply
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-slate-700/70 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {companyName}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {abn && <span>ABN: {abn}</span>}
            <span className="font-semibold tracking-wide text-slate-400">
              BUILT FOR THE HVAC TRADE
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
