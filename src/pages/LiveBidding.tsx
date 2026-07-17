import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bike,
  CarFront,
  Clock3,
  Footprints,
  Package,
  Scooter,
  Send,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LiveBidding() {
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState<string | null>(null);

  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <div className="min-h-screen bg-neutral-950 text-neutral-50 w-full">
        <div className="sticky z-50 backdrop-blur-xl bg-neutral-950/90 border-white/60 border-t-0 border-r-0 border-b-1 border-l-0 border-solid top-0">
          <div className="max-w-[1920px] flex mx-auto px-4 md:px-6 justify-between items-center w-full h-12 md:h-14 md:h-16">
            <div className="flex items-center gap-3">
              <div className="size-10 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] rounded-full bg-neutral-900 text-neutral-50 border-white/10 border-1 border-solid flex justify-center items-center">
                <Sparkles className="size-4 text-neutral-200" />
              </div>
              <div className="leading-none">
                <div className="font-semibold text-sm leading-5 tracking-tight">Livry</div>
                <div className="hidden sm:inline uppercase text-[#a1a1a1] text-[10px] tracking-[5.6px]">Community Network</div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-1">
              <Link to="/" className="no-underline"><Button className="rounded-full text-[#a1a1a1] text-sm leading-5 px-4 hover:text-neutral-50 cursor-pointer" variant="ghost">Platform</Button></Link>
              <Link to="/request" className="no-underline"><Button className="font-semibold rounded-full text-neutral-50 text-sm leading-5 px-4 cursor-pointer" variant="ghost">Modes</Button></Link>
              <Link to="/dashboard" className="no-underline"><Button className="rounded-full text-[#a1a1a1] text-sm leading-5 px-4 hover:text-neutral-50 cursor-pointer" variant="ghost">Network</Button></Link>
              <Link to="/tracking" className="no-underline"><Button className="rounded-full text-[#a1a1a1] text-sm leading-5 px-4 hover:text-neutral-50 cursor-pointer" variant="ghost">Story</Button></Link>
              <Link to="/bidding" className="no-underline"><Button className="rounded-full text-[#a1a1a1] text-sm leading-5 px-4 hover:text-neutral-50 cursor-pointer" variant="ghost">Cities</Button></Link>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <div className="rounded-full bg-neutral-900 border-white/10 border-1 border-solid flex px-3 py-2 items-center gap-2">
                <div className="size-7 font-semibold rounded-full bg-neutral-800 text-neutral-50 text-xs leading-4 flex justify-center items-center">AR</div>
                <div className="font-medium text-sm leading-5">Ari</div>
              </div>
              <Link to="/dashboard" className="no-underline"><Button className="font-semibold shadow-[0_0_30px_rgba(255,255,255,0.08)] rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-4 cursor-pointer">
                <Send className="size-4 mr-2" />
                My deliveries
              </Button></Link>
            </div>
          </div>
        </div>
        <div className="relative overflow-hidden">
          <div className="bg-cyan-400/12 absolute inset-0" />
          <div className="opacity-20 bg-cyan-400/6 absolute inset-0" />
          <div className="max-w-[1920px] flex mx-auto px-4 md:px-6 py-4 md:py-8 flex-col gap-8 w-full">
            <div className="grid grid-cols-1 gap-8">
              <div className="backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.35)] rounded-[28px] bg-neutral-900/90 border-white/10 border-1 border-solid flex p-4 md:p-6 flex-col gap-4 md:gap-6">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="inline-flex uppercase rounded-full bg-neutral-950/40 text-[#a1a1a1] text-[11px] tracking-[5.6px] border-white/10 border-1 border-solid mb-3 px-3 py-1 items-center gap-2">
                      <Package className="size-3 text-cyan-400" />
                      Request a delivery
                    </div>
                    <h1 className="font-semibold text-xl md:text-3xl leading-tight md:leading-9 tracking-tight">What do you need delivered?</h1>
                    <p className="max-w-2xl text-[#a1a1a1] text-sm leading-6 mt-2">
                      Tell us where it starts, where it ends, and what kind of ride fits best. Nearby couriers will bid with their price.
                    </p>
                  </div>
                  <div className="rounded-full bg-neutral-950/40 text-[#a1a1a1] text-xs leading-4 border-white/10 border-1 border-solid px-3 py-1">Live bidding</div>
                </div>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Pickup address</div>
                    <div className="rounded-2xl bg-neutral-950/40 text-neutral-50 text-sm leading-5 border-white/10 border-1 border-solid px-4 py-3">12 Mercer St, SoHo, New York</div>
                  </div>
                  <div className="grid gap-2">
                    <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Drop-off address</div>
                    <div className="rounded-2xl bg-neutral-950/40 text-neutral-50 text-sm leading-5 border-white/10 border-1 border-solid px-4 py-3">88 Kent Ave, Williamsburg, Brooklyn</div>
                  </div>
                </div>
                <div className="grid gap-3">
                  <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Package / vehicle type</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    <Button onClick={() => setVehicle("car")} className={`rounded-2xl bg-neutral-950/40 text-sm leading-5 border-white/10 border-0 border-solid px-4 justify-start h-12 md:h-14 cursor-pointer${vehicle === "car" ? " ring-2 ring-cyan-400" : ""}`} variant="outline">
                      <CarFront className="size-4 text-cyan-400 mr-2" />
                      Car
                    </Button>
                    <Button onClick={() => setVehicle("bike")} className={`rounded-2xl bg-neutral-950/40 text-sm leading-5 border-white/10 border-0 border-solid px-4 justify-start h-12 md:h-14 cursor-pointer${vehicle === "bike" ? " ring-2 ring-emerald-400" : ""}`} variant="outline">
                      <Bike className="size-4 text-emerald-400 mr-2" />
                      Bike
                    </Button>
                    <Button onClick={() => setVehicle("moped")} className={`rounded-2xl bg-neutral-950/40 text-sm leading-5 border-white/10 border-0 border-solid px-4 justify-start h-12 md:h-14 cursor-pointer${vehicle === "moped" ? " ring-2 ring-amber-400" : ""}`} variant="outline">
                      <Scooter className="size-4 text-amber-400 mr-2" />
                      Moped
                    </Button>
                    <Button onClick={() => setVehicle("tricycle")} className={`rounded-2xl bg-neutral-950/40 text-sm leading-5 border-white/10 border-0 border-solid px-4 justify-start h-12 md:h-14 cursor-pointer${vehicle === "tricycle" ? " ring-2 ring-fuchsia-400" : ""}`} variant="outline">
                      <Truck className="size-4 text-fuchsia-400 mr-2" />
                      Tricycle
                    </Button>
                    <Button onClick={() => setVehicle("truck")} className={`rounded-2xl bg-neutral-950/40 text-sm leading-5 border-white/10 border-0 border-solid px-4 justify-start h-12 md:h-14 cursor-pointer${vehicle === "truck" ? " ring-2 ring-blue-400" : ""}`} variant="outline">
                      <Truck className="size-4 text-blue-400 mr-2" />
                      Truck
                    </Button>
                    <Button onClick={() => setVehicle("walker")} className={`rounded-2xl bg-neutral-950/40 text-sm leading-5 border-white/10 border-0 border-solid px-4 justify-start h-12 md:h-14 cursor-pointer${vehicle === "walker" ? " ring-2 ring-rose-400" : ""}`} variant="outline">
                      <Footprints className="size-4 text-rose-400 mr-2" />
                      Walker
                    </Button>
                  </div>
                </div>
                <div className="grid gap-2">
                  <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Notes</div>
                  <div className="min-h-28 rounded-2xl bg-neutral-950/40 text-[#a1a1a1] text-sm leading-5 border-white/10 border-1 border-solid p-4">
                    Handle with care. Ring the buzzer twice. Leave at reception if unavailable.
                  </div>
                </div>
                <div className="rounded-3xl bg-neutral-950/40 border-white/10 border-1 border-solid p-4 md:p-5">
                  <div className="flex justify-between items-center gap-4">
                    <div>
                      <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Community offers</div>
                      <div className="font-semibold text-2xl leading-8 tracking-tight mt-1">3 couriers bidding</div>
                    </div>
                    <div className="inline-flex rounded-full bg-emerald-500/10 text-emerald-300 text-xs leading-4 border-emerald-500/30 border-1 border-solid px-3 py-1 items-center gap-2">
                      <span className="size-2 shadow-[0_0_12px_rgba(52,211,153,0.9)] rounded-full bg-emerald-400" />
                      Live updates
                    </div>
                  </div>
                  <div className="flex mt-4 flex-col gap-3">
                    <div className="rounded-2xl bg-neutral-900/80 border-white/10 border-1 border-solid p-3 md:p-4">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex items-center gap-3">
                          <div className="size-11 font-semibold rounded-full bg-neutral-800 text-neutral-50 text-sm leading-5 flex justify-center items-center">MC</div>
                          <div>
                            <div className="font-semibold">Maya Chen</div>
                            <div className="text-[#a1a1a1] text-sm leading-5">Bike · 4 min away · 98% on-time</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Bid</div>
                          <div className="font-semibold text-neutral-200 text-xl leading-7">$18.40</div>
                        </div>
                      </div>
                      <div className="flex mt-4 justify-between items-center gap-3">
                        <div className="text-[#a1a1a1] text-xs leading-4 flex items-center gap-2">
                          <Star className="size-3.5 text-amber-400" />
                          4.9 rating
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={() => navigate("/confirm-pay")} className="font-semibold rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-4 cursor-pointer">Accept</Button>
                          <Button onClick={() => alert("Bid declined")} className="rounded-full text-[#a1a1a1] text-sm leading-5 px-4 cursor-pointer" variant="ghost">Decline</Button>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-neutral-900/80 border-white/10 border-1 border-solid p-3 md:p-4">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex items-center gap-3">
                          <div className="size-11 font-semibold rounded-full bg-neutral-800 text-neutral-50 text-sm leading-5 flex justify-center items-center">JL</div>
                          <div>
                            <div className="font-semibold">Jordan Lee</div>
                            <div className="text-[#a1a1a1] text-sm leading-5">Bike · 6 min away · 4.9 rating</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Bid</div>
                          <div className="font-semibold text-neutral-200 text-xl leading-7">$16.90</div>
                        </div>
                      </div>
                      <div className="flex mt-4 justify-between items-center gap-3">
                        <div className="text-[#a1a1a1] text-xs leading-4 flex items-center gap-2">
                          <Star className="size-3.5 text-amber-400" />
                          Fastest response
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={() => navigate("/confirm-pay")} className="font-semibold rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-4 cursor-pointer">Accept</Button>
                          <Button onClick={() => alert("Bid declined")} className="rounded-full text-[#a1a1a1] text-sm leading-5 px-4 cursor-pointer" variant="ghost">Decline</Button>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-neutral-900/80 border-white/10 border-1 border-solid p-3 md:p-4">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex items-center gap-3">
                          <div className="size-11 font-semibold rounded-full bg-neutral-800 text-neutral-50 text-sm leading-5 flex justify-center items-center">SO</div>
                          <div>
                            <div className="font-semibold">Sam Ortiz</div>
                            <div className="text-[#a1a1a1] text-sm leading-5">Moped · 9 min away · 4.8 rating</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Bid</div>
                          <div className="font-semibold text-neutral-200 text-xl leading-7">$21.00</div>
                        </div>
                      </div>
                      <div className="flex mt-4 justify-between items-center gap-3">
                        <div className="text-[#a1a1a1] text-xs leading-4 flex items-center gap-2">
                          <Clock3 className="size-3.5 text-cyan-400" />
                          Best for fragile items
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={() => navigate("/confirm-pay")} className="font-semibold rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-4 cursor-pointer">Accept</Button>
                          <Button onClick={() => alert("Bid declined")} className="rounded-full text-[#a1a1a1] text-sm leading-5 px-4 cursor-pointer" variant="ghost">Decline</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.35)] rounded-[28px] bg-neutral-900/90 border-white/10 border-1 border-solid flex p-4 md:p-6 flex-col gap-4 md:gap-6">
              <div className="rounded-3xl bg-neutral-950/40 border-white/10 border-1 border-solid p-4">
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Map preview</div>
                    <div className="font-semibold text-2xl leading-8 tracking-tight mt-1">Awaiting your selection</div>
                  </div>
                  <div className="rounded-full bg-cyan-500/10 text-cyan-300 text-xs leading-4 border-cyan-500/30 border-1 border-solid px-3 py-1">3 offers in</div>
                </div>
                <div className="relative rounded-[22px] border-white/10 border-1 border-solid mt-4 overflow-hidden">
                  <img alt="Live route map" className="object-cover w-full h-48 md:h-130" src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png" />
                  <div className="bg-gradient-to-t from-background/35 via-transparent to-cyan-500/10 absolute inset-0" />
                  <div className="backdrop-blur-md rounded-full bg-neutral-950/70 text-[#a1a1a1] text-xs leading-4 border-white/10 border-1 border-solid absolute left-4 top-4 px-3 py-1">Pickup to drop-off locked</div>
                  <div className="backdrop-blur-md rounded-full bg-emerald-500/10 text-emerald-300 text-xs leading-4 border-emerald-500/30 border-1 border-solid absolute right-4 top-4 px-3 py-1">Awaiting your selection · 3 offers in</div>
                  <div className="backdrop-blur-md rounded-2xl bg-neutral-950/80 border-white/10 border-1 border-solid absolute right-4 bottom-4 px-4 py-3">
                    <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[4.8px]">Selected offer</div>
                    <div className="flex mt-1 items-center gap-3">
                      <div className="size-10 font-semibold rounded-full bg-neutral-800 text-neutral-50 text-sm leading-5 flex justify-center items-center">--</div>
                      <div>
                        <div className="font-semibold text-[#a1a1a1]">No offer selected</div>
                        <div className="text-[#a1a1a1] text-sm leading-5">Choose a courier to continue</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl bg-neutral-950/40 border-white/10 border-1 border-solid p-4 md:p-5">
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Offer summary</div>
                    <div className="font-semibold text-xl leading-7 tracking-tight mt-1">Preview selected courier</div>
                  </div>
                  <div className="rounded-full bg-neutral-900 text-[#a1a1a1] text-xs leading-4 border-white/10 border-1 border-solid px-3 py-1">Disabled until selected</div>
                </div>
                <div className="rounded-2xl bg-neutral-900/60 border-white/10 border-1 border-dashed mt-4 p-4">
                  <div className="flex items-center gap-3">
                    <div className="size-12 font-semibold rounded-full bg-neutral-800 text-neutral-50 text-sm leading-5 flex justify-center items-center">AR</div>
                    <div>
                      <div className="font-semibold text-[#a1a1a1]">Select an offer</div>
                      <div className="text-[#a1a1a1] text-sm leading-5">Courier, vehicle, and price will appear here</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 text-sm leading-5 mt-4 gap-3">
                    <div className="rounded-xl bg-neutral-950/40 border-white/10 border-1 border-solid p-3">
                      <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[4.8px]">Courier</div>
                      <div className="font-medium text-[#a1a1a1] mt-1">—</div>
                    </div>
                    <div className="rounded-xl bg-neutral-950/40 border-white/10 border-1 border-solid p-3">
                      <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[4.8px]">Vehicle</div>
                      <div className="font-medium text-[#a1a1a1] mt-1">—</div>
                    </div>
                    <div className="rounded-xl bg-neutral-950/40 border-white/10 border-1 border-solid p-3">
                      <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[4.8px]">Price</div>
                      <div className="font-medium text-[#a1a1a1] mt-1">—</div>
                    </div>
                  </div>
                  <Button className="rounded-2xl bg-neutral-800 text-[#a1a1a1] mt-4 w-full h-12" disabled>Accept offer</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
