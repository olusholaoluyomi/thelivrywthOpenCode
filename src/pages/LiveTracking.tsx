import { Link } from "react-router-dom";
import { Bike, HelpCircle, MessageSquare, Phone, Sparkles } from "lucide-react";

export default function LiveTracking() {
  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <div className="relative min-h-screen bg-neutral-950 text-neutral-50 w-full">
        <div className="pointer-events-none opacity-70 bg-cyan-400/12 absolute inset-0" />
        <header className="fixed z-50 backdrop-blur-xl bg-neutral-950/70 border-white/60 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex left-0 top-0 px-4 md:px-8 py-4 justify-between items-center w-full">
          <div className="flex items-center gap-4">
            <div className="size-9 shadow-[0_0_24px_rgba(34,211,238,0.12)] rounded-full bg-white/5 text-neutral-50 border-white/10 border-1 border-solid flex justify-center items-center">
              <Sparkles className="size-4 text-neutral-200" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-xs md:text-sm leading-5 tracking-tight">Livry</span>
              <span className="hidden sm:inline uppercase text-[#a1a1a1] text-[10px] tracking-[5.6px]">Community Network</span>
            </div>
          </div>
          <nav className="hidden md:flex left-1/2 -translate-x-1/2 text-[#a1a1a1] text-sm leading-5 absolute items-center gap-8">
            <Link to="/" className="transition-colors hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Platform</Link>
            <Link to="/request" className="transition-colors hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Modes</Link>
            <Link to="/dashboard" className="transition-colors hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Network</Link>
            <span className="font-semibold text-neutral-50">Story</span>
            <Link to="/bidding" className="transition-colors hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Cities</Link>
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-3">
              <div className="backdrop-blur-xl rounded-full bg-white/5 border-white/10 border-1 border-solid flex px-3 py-2 items-center gap-2">
                <div className="size-7 rounded-full bg-neutral-800 border-white/10 border-1 border-solid overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200" alt="User avatar" className="object-cover w-full h-full" />
                </div>
                <span className="font-medium text-neutral-50 text-xs leading-4">Maya</span>
              </div>
            </div>
            <button onClick={() => alert("Help center coming soon")} className="size-10 backdrop-blur-xl transition-colors rounded-full bg-white/5 text-neutral-50 border-white/10 border-1 border-solid flex justify-center items-center cursor-pointer hover:bg-white/10">
              <HelpCircle className="size-4" />
            </button>
          </div>
        </header>
        <main className="relative pt-24">
          <section className="relative h-[calc(100vh-4rem)] md:h-[calc(100vh-6rem)] px-8 pb-8 w-full overflow-hidden">
            <div className="absolute inset-0">
              <img src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png" alt="Live city map" className="object-cover opacity-55 w-full h-full" />
              <div className="bg-slate-950/20 absolute inset-0" />
              <div className="bg-cyan-400/18 absolute inset-0" />
            </div>
            <div className="z-10 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] rounded-3xl bg-neutral-900/70 border-white/10 border-1 border-solid absolute left-2 right-2 md:left-8 top-20 md:top-28 p-4 md:p-6 w-auto md:w-105">
              <div className="flex justify-between items-center">
                <div>
                  <p className="uppercase text-[#a1a1a1] text-[10px] tracking-[5.6px]">Live tracking</p>
                  <h2 className="font-semibold text-2xl leading-8 tracking-tight mt-2">Order in motion</h2>
                </div>
                <div className="rounded-full bg-emerald-400/10 text-emerald-300 text-xs leading-4 border-emerald-400/20 border-1 border-solid flex px-3 py-1 items-center gap-2">
                  <span className="size-2 shadow-[0_0_18px_rgba(52,211,153,0.9)] rounded-full bg-emerald-400" />
                  Active
                </div>
              </div>
              <div className="space-y-5 mt-6">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <span className="size-3 shadow-[0_0_18px_rgba(34,211,238,0.95)] rounded-full bg-neutral-200" />
                    <span className="bg-gradient-to-b from-primary via-primary/40 to-transparent mt-2 w-px h-14" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-neutral-50 text-sm leading-5">Order placed</p>
                    <p className="text-[#a1a1a1] text-xs leading-4 mt-1">Request confirmed and routed to nearby couriers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <span className="size-3 shadow-[0_0_18px_rgba(34,211,238,0.95)] rounded-full bg-neutral-200" />
                    <span className="bg-gradient-to-b from-primary via-primary/40 to-transparent mt-2 w-px h-14" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-neutral-50 text-sm leading-5">Courier en route</p>
                    <p className="text-[#a1a1a1] text-xs leading-4 mt-1">Nearest rider matched and moving through the grid.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <span className="size-3 rounded-full bg-white/5 border-white/15 border-1 border-solid" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#a1a1a1] text-sm leading-5">Delivered</p>
                    <p className="text-[#a1a1a1] text-xs leading-4 mt-1">Completion and handoff confirmation pending.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-white/5 border-white/10 border-1 border-solid mt-6 p-3 md:p-4">
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-full bg-neutral-800 border-white/10 border-1 border-solid overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200" alt="Courier avatar" className="object-cover w-full h-full" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between items-center gap-3">
                      <div>
                        <p className="font-semibold text-neutral-50 text-sm leading-5">Jordan Lee</p>
                        <p className="text-[#a1a1a1] text-xs leading-4">Bike courier · 4.9 rating</p>
                      </div>
                      <div className="rounded-full bg-white/5 text-[#a1a1a1] text-xs leading-4 border-white/10 border-1 border-solid flex px-2 py-1 items-center gap-1">
                        <Bike className="size-3 text-neutral-200" />
                        Eco
                      </div>
                    </div>
                    <div className="flex mt-3 justify-between items-end">
                      <div>
                        <p className="uppercase text-[#a1a1a1] text-[10px] tracking-[4.8px]">ETA</p>
                        <p className="drop-shadow-[0_0_18px_rgba(34,211,238,0.35)] font-semibold text-neutral-200 text-3xl md:text-4xl leading-8 md:leading-10 tracking-tight">04:12</p>
                      </div>
                      <div className="text-right">
                        <p className="uppercase text-[#a1a1a1] text-[10px] tracking-[4.8px]">Vehicle</p>
                        <p className="text-neutral-50 text-sm leading-5">Electric bike</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex mt-4 gap-3">
                  <button onClick={() => alert("Messaging feature coming soon")} className="backdrop-blur-xl transition-colors font-medium rounded-full bg-white/5 text-neutral-50 text-sm leading-5 border-white/10 border-1 border-solid px-4 py-3 flex-1 cursor-pointer hover:bg-white/10">
                    <span className="inline-flex items-center gap-2">
                      <MessageSquare className="size-4 text-neutral-200" />
                      Message courier
                    </span>
                  </button>
                  <button onClick={() => alert("Calling feature coming soon")} className="backdrop-blur-xl transition-colors font-medium rounded-full bg-white/5 text-neutral-50 text-sm leading-5 border-white/10 border-1 border-solid px-4 py-3 flex-1 cursor-pointer hover:bg-white/10">
                    <span className="inline-flex items-center gap-2">
                      <Phone className="size-4 text-neutral-200" />
                      Call courier
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className="z-10 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] rounded-2xl bg-neutral-900/75 border-white/10 border-1 border-solid absolute left-2 right-2 md:left-auto md:right-8 bottom-20 md:bottom-10 p-4 w-auto md:w-70">
              <div className="flex items-center gap-3">
                <div className="relative size-10 rounded-full bg-emerald-400/10 border-emerald-400/20 border-1 border-solid flex justify-center items-center">
                  <span className="size-3 shadow-[0_0_18px_rgba(52,211,153,0.95)] rounded-full bg-emerald-400 absolute" />
                  <span className="size-6 animate-ping rounded-full bg-emerald-400/30 absolute" />
                </div>
                <div className="min-w-0">
                  <p className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Live update</p>
                  <p className="font-semibold text-neutral-50 text-sm leading-5">Arriving in 4 min</p>
                </div>
              </div>
            </div>
            <div className="z-10 flex absolute inset-x-0 bottom-4 md:bottom-8 justify-center">
              <div className="backdrop-blur-xl uppercase rounded-full bg-white/5 text-[#a1a1a1] text-xs leading-4 tracking-[5.6px] border-white/10 border-1 border-solid flex px-4 py-2 items-center gap-3">
                <span className="size-1.5 shadow-[0_0_12px_rgba(34,211,238,0.9)] rounded-full bg-neutral-200" />
                Live route tracking
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
