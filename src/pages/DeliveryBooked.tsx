import { Link } from "react-router-dom";
import {
  BellRing,
  Check,
  ListOrdered,
  Lock,
  MapPinned,
  MessageCircle,
  Navigation2,
  Package,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

export default function DeliveryBooked() {
  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <div className="min-h-screen bg-cyan-400/12 text-neutral-50 w-full">
        <div className="min-h-screen max-w-[1920px] flex mx-auto flex-col w-full">
          <div className="backdrop-blur-xl bg-neutral-950/80 border-white/10 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
            <div className="flex px-3 md:px-4 justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <div className="size-10 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_0_24px_rgba(34,211,238,0.12)] rounded-full bg-neutral-900 text-[#a1a1a1] border-white/10 border-1 border-solid flex justify-center items-center">
                  <Sparkles className="size-4" />
                </div>
                <div className="leading-none">
                  <div className="font-semibold text-sm leading-5 tracking-tight">Livry</div>
                  <div className="hidden sm:inline uppercase text-[#a1a1a1] text-[10px] tracking-[7.2px]">Community Network</div>
                </div>
              </div>
              <div className="hidden md:flex justify-center items-center gap-8">
                <Link to="/" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Platform</Link>
                <Link to="/request" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Modes</Link>
                <Link to="/dashboard" className="font-semibold text-neutral-50 text-sm leading-5 hover:text-white no-underline">Network</Link>
                <Link to="/tracking" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Story</Link>
                <Link to="/bidding" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Cities</Link>
              </div>
              <div className="hidden md:flex items-center gap-3">
                <div className="rounded-full bg-neutral-900 border-white/10 border-1 border-solid flex px-3 py-2 items-center gap-2">
                  <div className="size-7 font-medium rounded-full bg-neutral-800 text-neutral-50 text-xs leading-4 flex justify-center items-center">AR</div>
                  <div className="font-medium text-sm leading-5">Ari</div>
                </div>
                <Link to="/dashboard" className="no-underline">
                  <button className="inline-flex shadow-sm font-medium rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-4 py-2 justify-center items-center gap-2 cursor-pointer">
                    <Send className="size-4" />
                    My deliveries
                  </button>
                </Link>
              </div>
            </div>
          </div>
          <div className="flex px-3 md:px-4 py-4 md:py-6 justify-center items-start flex-1">
            <div className="max-w-[760px] w-full">
              <div className="backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] rounded-[28px] bg-neutral-900/90 border-white/10 border-1 border-solid p-3 md:p-4">
                <div className="flex flex-col gap-4">
                  <div className="text-center flex flex-col items-center gap-3">
                    <div className="inline-flex uppercase rounded-full bg-cyan-500/10 text-cyan-300 text-[11px] tracking-[7.2px] border-cyan-500/20 border-1 border-solid px-4 py-2 items-center gap-2">
                      <Lock className="size-3.5" />
                      Payment confirmed
                    </div>
                    <div className="space-y-2">
                      <h1 className="font-semibold text-xl md:text-2xl leading-7 md:leading-8 tracking-tight">Delivery booked</h1>
                      <p className="max-w-2xl text-[#a1a1a1] text-sm leading-6 mx-auto">
                        Your payment is secured in escrow and the selected courier has been notified to begin the journey.
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-4">
                    <div className="rounded-3xl bg-neutral-950/40 border-white/10 border-1 border-solid p-3 md:p-4">
                      <div className="flex justify-between items-center gap-4">
                        <div>
                          <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[7.2px]">Order summary</div>
                          <div className="font-semibold text-xl leading-7 mt-2">Pickup to drop-off locked</div>
                        </div>
                        <div className="font-medium rounded-full bg-emerald-500/10 text-emerald-300 text-xs leading-4 border-emerald-500/20 border-1 border-solid px-3 py-1">Paid</div>
                      </div>
                      <div className="grid rounded-2xl bg-neutral-900/60 border-white/10 border-1 border-solid mt-4 p-3 md:p-4 gap-3">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[6.4px]">Route</div>
                            <div className="font-medium text-sm leading-5 mt-1">12 Mercer St, SoHo → 88 Kent Ave, Williamsburg</div>
                          </div>
                          <MapPinned className="size-5 shrink-0 text-cyan-300" />
                        </div>
                        <div className="rounded-xl bg-neutral-950/40 border-white/10 border-1 border-solid flex px-4 py-3 justify-between items-center gap-3">
                          <div>
                            <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[6.4px]">Selected courier</div>
                            <div className="font-medium text-sm leading-5 mt-1">Maya Chen · Bike · 4 min away</div>
                          </div>
                          <div className="text-[#a1a1a1] text-sm leading-5 flex items-center gap-2">
                            <Star className="size-4 fill-amber-300 text-amber-300" />
                            4.9
                          </div>
                        </div>
                        <div className="grid rounded-xl bg-neutral-950/40 border-white/10 border-1 border-solid p-4 gap-3">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[6.4px]">Escrow status</div>
                              <div className="font-medium text-emerald-300 text-sm leading-5 mt-1">Payment secured</div>
                            </div>
                            <ShieldCheck className="size-5 text-cyan-300" />
                          </div>
                          <p className="text-[#a1a1a1] text-sm leading-6">Funds are held securely until delivery completion, then released to the courier automatically.</p>
                        </div>
                      </div>
                    </div>
                    <div className="grid rounded-3xl bg-neutral-950/40 border-white/10 border-1 border-solid p-3 md:p-4 gap-3 md:gap-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[6.4px]">Live tracking</div>
                          <div className="font-semibold text-xl leading-7 mt-1">Courier en route</div>
                        </div>
                        <div className="font-medium rounded-full bg-cyan-500/10 text-cyan-300 text-xs leading-4 border-cyan-500/20 border-1 border-solid px-3 py-1">ETA 9 min</div>
                      </div>
                      <div className="rounded-2xl bg-neutral-900/60 border-white/10 border-1 border-solid overflow-hidden">
                        <div className="relative aspect-[16/10] w-full">
                          <img alt="Live delivery map preview" className="object-cover w-full h-full" src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png" />
                          <div className="bg-gradient-to-t from-background/55 via-background/10 to-transparent absolute inset-0" />
                          <div className="backdrop-blur-md font-medium rounded-full bg-neutral-950/70 text-neutral-50 text-xs leading-4 border-white/10 border-1 border-solid absolute left-4 top-4 px-3 py-1">Route active</div>
                          <div className="backdrop-blur-md rounded-2xl bg-neutral-950/75 border-white/10 border-1 border-solid flex absolute inset-x-4 bottom-4 px-4 py-3 justify-between items-center gap-3">
                            <div>
                              <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[6.4px]">Current position</div>
                              <div className="font-medium text-sm leading-5 mt-1">Maya Chen is 1.2 miles away</div>
                            </div>
                            <div className="text-cyan-300 flex items-center gap-2">
                              <Navigation2 className="size-4" />
                              <span className="font-medium text-sm leading-5">Moving</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="grid rounded-2xl bg-neutral-900/60 border-white/10 border-1 border-solid p-3 md:p-4 gap-3">
                        <div className="flex justify-between items-center">
                          <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[6.4px]">Progress</div>
                          <div className="text-[#a1a1a1] text-xs leading-4">Confirmed → En route → Delivered</div>
                        </div>
                        <div className="grid gap-3">
                          <div className="flex items-start gap-3">
                            <div className="size-8 rounded-full bg-emerald-500/10 text-emerald-300 border-emerald-500/20 border-1 border-solid flex mt-1 justify-center items-center">
                              <Check className="size-4" />
                            </div>
                            <div>
                              <div className="font-medium text-sm leading-5">Confirmed</div>
                              <div className="text-[#a1a1a1] text-sm leading-5">Payment processed and escrow secured</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="size-8 rounded-full bg-cyan-500/10 text-cyan-300 border-cyan-500/20 border-1 border-solid flex mt-1 justify-center items-center">
                              <Truck className="size-4" />
                            </div>
                            <div>
                              <div className="font-medium text-sm leading-5">En route</div>
                              <div className="text-[#a1a1a1] text-sm leading-5">Courier is heading to pickup now</div>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="size-8 rounded-full bg-neutral-950/60 text-[#a1a1a1] border-white/10 border-1 border-solid flex mt-1 justify-center items-center">
                              <Package className="size-4" />
                            </div>
                            <div>
                              <div className="font-medium text-[#a1a1a1] text-sm leading-5">Delivered</div>
                              <div className="text-[#a1a1a1] text-sm leading-5">Funds release after completion</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex pt-1 flex-col gap-3">
                      <Link to="/tracking" className="no-underline">
                        <button className="inline-flex font-semibold shadow-[0_0_0_1px_rgba(34,211,238,0.15),0_0_30px_rgba(34,211,238,0.18)] rounded-2xl bg-neutral-200 text-neutral-900 text-sm leading-5 px-5 justify-center items-center gap-2 h-12 cursor-pointer">
                          <BellRing className="size-4" />
                          Track delivery
                        </button>
                      </Link>
                      <div className="grid gap-2">
                        <button onClick={() => alert("Messaging feature coming soon")} className="inline-flex font-medium rounded-2xl bg-neutral-950/40 text-neutral-50 text-sm leading-5 border-white/10 border-1 border-solid px-4 justify-center items-center gap-2 h-11 cursor-pointer">
                          <MessageCircle className="size-4" />
                          Message courier
                        </button>
                        <Link to="/dashboard" className="no-underline">
                          <button className="inline-flex font-medium rounded-2xl bg-neutral-950/40 text-neutral-50 text-sm leading-5 border-white/10 border-1 border-solid px-4 justify-center items-center gap-2 h-11 cursor-pointer">
                            <ListOrdered className="size-4" />
                            View my deliveries
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
