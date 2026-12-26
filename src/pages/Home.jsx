
import { ArrowRight, ArrowUpRight, Package, Truck } from "lucide-react";
import Button from "../components/ui/Button";

function Home() {
  return (
    <>
      {/* Hero section */}
      <section className="bg-brand-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-amber">
              HVAC trade supply · Australia
            </p>

            <h1 className="mt-6 max-w-xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              The parts you need.
              <span className="block text-blue-400">
                The supply you trust.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
              A dedicated supply destination for residential,
              commercial and industrial HVAC spare parts.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button
                variant="primary"
                rightIcon={<ArrowRight size={17} />}
              >
                Explore products
              </Button>

              <Button variant="secondary">
                Trade enquiries
              </Button>
            </div>
          </div>

          {/* Supply information panel */}
          <div className="relative">
            <div className="rounded-xl border border-white/10 bg-white/5 p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-amber">
                Built around the trade
              </p>

              <div className="mt-9 space-y-7">
                <div className="flex gap-4">
                  <Package className="shrink-0 text-blue-400" size={26} />
                  <div>
                    <h2 className="font-bold">
                      HVAC spare parts
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Components for residential, commercial and
                      industrial applications.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Truck className="shrink-0 text-blue-400" size={26} />
                  <div>
                    <h2 className="font-bold">
                      Australian dispatch
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      Delivery through Australia Post and StarTrack
                      as outlined in the project brief.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-9 border-t border-white/10 pt-6">
                <p className="text-sm text-slate-400">
                  Serving the HVAC trade from
                </p>
                <p className="mt-1 font-semibold">
                  Guildford, NSW, Australia
                  <ArrowUpRight
                    size={15}
                    className="ml-2 inline text-brand-amber"
                  />
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Home;
