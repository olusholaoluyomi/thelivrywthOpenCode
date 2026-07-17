import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bike,
  CarFront,
  CheckCircle2,
  Footprints,
  MapPinned,
  Navigation,
  Route,
  Scooter,
  Send,
  Sparkles,
  Truck,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";


export default function RequestDelivery() {
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState<string | null>(null);

  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <div className="relative min-h-screen bg-neutral-950 text-neutral-50 overflow-hidden">
        <div className="pointer-events-none bg-cyan-400/12 absolute inset-0" />
        <div className="pointer-events-none opacity-20 bg-white/4 absolute inset-0" />
        <header className="sticky z-50 backdrop-blur-xl bg-neutral-950/80 border-white/60 border-t-0 border-r-0 border-b-1 border-l-0 border-solid top-0">
          <div className="max-w-[1920px] flex mx-auto px-4 md:px-8 justify-between items-center w-full h-20">
            <div className="flex items-center gap-4">
              <div className="size-9 shadow-[0_0_30px_rgba(34,211,238,0.25)] rounded-full bg-neutral-200 text-neutral-900 flex justify-center items-center">
                <Sparkles className="size-4" />
              </div>
              <div className="leading-none flex flex-col">
                <span className="font-semibold text-lg leading-7 tracking-tight">Livry</span>
                <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[5.6px]">Community Network</span>
              </div>
            </div>
            <nav className="hidden items-center gap-8">
              <Link to="/" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Platform</Link>
              <Link to="/request" className="font-semibold text-neutral-50 text-sm leading-5 hover:text-white no-underline">Modes</Link>
              <Link to="/dashboard" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Network</Link>
              <Link to="/tracking" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Story</Link>
              <Link to="/bidding" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Cities</Link>
            </nav>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-neutral-900 border-white/10 border-1 border-solid flex px-3 py-2 items-center gap-2">
                <div className="size-7 font-semibold rounded-full bg-neutral-800 text-neutral-50 text-xs leading-4 flex justify-center items-center">AR</div>
                <span className="text-[#a1a1a1] text-sm leading-5">Ari</span>
              </div>
              <Link to="/dashboard" className="no-underline">
                <Button className="font-semibold shadow-[0_0_24px_rgba(34,211,238,0.22)] rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-5 py-2">
                  <Send className="size-4 mr-2" />
                  My deliveries
                </Button>
              </Link>
            </div>
          </div>
        </header>
        <main className="max-w-[1920px] flex mx-auto p-4 md:p-8 flex-col gap-6 md:gap-12 w-full">
          <section className="grid grid-cols-1 gap-6 md:gap-8">
            <div className="col-span-12">
              <Card className="shadow-2xl shadow-black/30 backdrop-blur-xl rounded-3xl bg-neutral-900/80 border-white/70 border-0 border-solid p-5 md:p-8 gap-4 md:gap-6">
                <CardHeader className="p-0 gap-3">
                  <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px] flex items-center gap-2">
                    <MapPinned className="size-4 text-cyan-400" />
                    Request a delivery
                  </div>
                  <CardTitle className="font-semibold text-2xl md:text-4xl leading-tight md:leading-10 tracking-tight">What do you need delivered?</CardTitle>
                  <CardDescription className="max-w-2xl text-[#a1a1a1] text-sm leading-5">
                    Tell us where it starts, where it ends, and what kind of ride fits best. The network will estimate the fastest match in real time.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid p-0 gap-6">
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Pickup address</Label>
                      <Input className="rounded-2xl bg-neutral-950/60 text-sm leading-5 border-white/10 border-0 border-solid px-4 h-12" value="12 Mercer St, SoHo, New York" readOnly />
                    </div>
                    <div className="grid gap-2">
                      <Label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Drop-off address</Label>
                      <Input className="rounded-2xl bg-neutral-950/60 text-sm leading-5 border-white/10 border-0 border-solid px-4 h-12" value="88 Kent Ave, Williamsburg, Brooklyn" readOnly />
                    </div>
                  </div>
                  <div className="grid gap-3">
                    <Label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Package size / type</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
                      <Button variant="outline" onClick={() => setVehicle("car")} className={`cursor-pointer rounded-2xl text-neutral-50 border-white/10 border-0 border-solid flex-col gap-2 h-16 md:h-20 ${vehicle === "car" ? "bg-neutral-200 text-neutral-900" : "bg-neutral-950/40"}`}>
                        <CarFront className="size-5 text-cyan-400" />
                        <span className="text-xs leading-4">Car</span>
                      </Button>
                      <Button variant="outline" onClick={() => setVehicle("bike")} className={`cursor-pointer rounded-2xl text-neutral-50 border-white/10 border-0 border-solid flex-col gap-2 h-16 md:h-20 ${vehicle === "bike" ? "bg-neutral-200 text-neutral-900" : "bg-neutral-950/40"}`}>
                        <Bike className="size-5 text-emerald-400" />
                        <span className="text-xs leading-4">Bike</span>
                      </Button>
                      <Button variant="outline" onClick={() => setVehicle("moped")} className={`cursor-pointer rounded-2xl text-neutral-50 border-white/10 border-0 border-solid flex-col gap-2 h-16 md:h-20 ${vehicle === "moped" ? "bg-neutral-200 text-neutral-900" : "bg-neutral-950/40"}`}>
                        <Scooter className="size-5 text-amber-400" />
                        <span className="text-xs leading-4">Moped</span>
                      </Button>
                      <Button variant="outline" onClick={() => setVehicle("tricycle")} className={`cursor-pointer rounded-2xl text-neutral-50 border-white/10 border-0 border-solid flex-col gap-2 h-16 md:h-20 ${vehicle === "tricycle" ? "bg-neutral-200 text-neutral-900" : "bg-neutral-950/40"}`}>
                        <Truck className="size-5 text-fuchsia-400" />
                        <span className="text-xs leading-4">Tricycle</span>
                      </Button>
                      <Button variant="outline" onClick={() => setVehicle("truck")} className={`cursor-pointer rounded-2xl text-neutral-50 border-white/10 border-0 border-solid flex-col gap-2 h-16 md:h-20 ${vehicle === "truck" ? "bg-neutral-200 text-neutral-900" : "bg-neutral-950/40"}`}>
                        <Truck className="size-5 text-blue-400" />
                        <span className="text-xs leading-4">Truck</span>
                      </Button>
                      <Button variant="outline" onClick={() => setVehicle("walker")} className={`cursor-pointer rounded-2xl text-neutral-50 border-white/10 border-0 border-solid flex-col gap-2 h-16 md:h-20 ${vehicle === "walker" ? "bg-neutral-200 text-neutral-900" : "bg-neutral-950/40"}`}>
                        <Footprints className="size-5 text-teal-400" />
                        <span className="text-xs leading-4">Walker</span>
                      </Button>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Notes</Label>
                    <Textarea className="min-h-32 rounded-2xl bg-neutral-950/60 text-sm leading-5 border-white/10 border-0 border-solid px-4 py-3" value="Handle with care. Ring the buzzer twice. Leave at reception if unavailable." readOnly />
                  </div>
                  <div className="grid rounded-3xl bg-neutral-950/50 border-white/10 border-1 border-solid p-6 gap-4">
                    <div className="grid gap-3">
                      <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Live estimate</div>
                      <div className="flex items-end gap-3">
                        <span className="font-semibold text-cyan-300 text-5xl leading-12 tracking-tight">$18.40</span>
                        <span className="text-[#a1a1a1] text-sm leading-5 pb-1">· ETA 11 min</span>
                      </div>
                      <div className="rounded-full bg-neutral-800 h-2 overflow-hidden">
                        <div className="w-[72%] bg-[linear-gradient(90deg,oklch(0.696_0.17_162.48),oklch(0.488_0.243_264.376))] shadow-[0_0_18px_rgba(34,211,238,0.35)] rounded-full h-full" />
                      </div>
                    </div>
                    <div className="grid rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4 gap-3">
                      <div className="text-sm leading-5 flex justify-between items-center">
                        <span className="text-[#a1a1a1]">Optimized across</span>
                        <span className="font-semibold text-neutral-50">3 riders</span>
                      </div>
                      <div className="text-sm leading-5 flex justify-between items-center">
                        <span className="text-[#a1a1a1]">Distance</span>
                        <span className="font-semibold text-neutral-50">4.8 mi</span>
                      </div>
                      <div className="text-sm leading-5 flex justify-between items-center">
                        <span className="text-[#a1a1a1]">Carbon saved</span>
                        <span className="font-semibold text-emerald-400">1.2 kg</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="col-span-12">
              <div className="grid gap-6">
                <Card className="shadow-2xl shadow-black/30 backdrop-blur-xl rounded-3xl bg-neutral-900/80 border-white/70 border-0 border-solid p-3 md:p-4 gap-3 md:gap-4 overflow-hidden">
                  <CardHeader className="p-2 gap-2">
                    <div className="flex justify-between items-center">
                      <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Real-time map</div>
                      <Badge className="rounded-full bg-emerald-500/15 text-emerald-300 px-3 py-1">ETA 11 min · optimized across 3 riders</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="relative p-0">
                    <div className="relative aspect-[4/3] rounded-2xl bg-neutral-950 border-white/10 border-1 border-solid overflow-hidden">
                      <img src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png" alt="Dark city navigation map" className="object-cover opacity-80 w-full h-full" />
                      <div className="bg-slate-950/35 absolute inset-0" />
                      <div className="backdrop-blur-md rounded-full bg-neutral-950/70 text-cyan-300 text-xs leading-4 border-cyan-400/30 border-1 border-solid absolute left-6 top-6 px-3 py-2">
                        <Route className="inline size-3 mr-2" />
                        Pickup to drop-off locked
                      </div>
                      <div className="backdrop-blur-md rounded-2xl bg-neutral-900/80 border-white/10 border-1 border-solid absolute right-6 bottom-6 p-4">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-full bg-neutral-800 text-neutral-50 flex justify-center items-center">
                            <Navigation className="size-4" />
                          </div>
                          <div>
                            <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Matched courier</div>
                            <div className="font-semibold text-sm leading-5">Maya · Bike</div>
                          </div>
                        </div>
                      </div>
                      <div className="left-[22%] top-[28%] size-3 shadow-[0_0_18px_rgba(34,211,238,0.8)] rounded-full bg-cyan-400 absolute" />
                      <div className="right-[18%] bottom-[24%] size-3 shadow-[0_0_18px_rgba(74,222,128,0.8)] rounded-full bg-emerald-400 absolute" />
                      <div className="left-[24%] top-[30%] h-[42%] w-[52%] [clip-path:polygon(0%_58%,18%_52%,34%_44%,50%_38%,66%_30%,82%_22%,100%_16%,100%_24%,82%_30%,66%_38%,50%_46%,34%_54%,18%_62%,0%_70%)] shadow-[0_0_24px_rgba(34,211,238,0.25)] rounded-full border-cyan-400/60 border-1 border-solid absolute" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="shadow-2xl shadow-black/30 backdrop-blur-xl rounded-3xl bg-neutral-900/80 border-white/70 border-0 border-solid p-4 md:p-6 gap-4 md:gap-5">
                  <CardHeader className="p-0 gap-2">
                    <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Courier summary</div>
                    <CardTitle className="font-semibold text-2xl leading-8 tracking-tight">Ready to confirm</CardTitle>
                  </CardHeader>
                  <CardContent className="grid p-0 gap-5">
                    <div className="rounded-2xl bg-neutral-950/50 border-white/10 border-1 border-solid flex flex-col sm:flex-row p-4 items-start sm:items-center gap-3 sm:gap-4">
                      <div className="size-14 rounded-2xl bg-neutral-800 text-neutral-50 flex justify-center items-center">
                        <Bike className="size-6" />
                      </div>
                      <div className="flex-1">
                        <div className="text-[#a1a1a1] text-sm leading-5">Matched courier</div>
                        <div className="font-semibold text-lg leading-7">Maya Chen</div>
                        <div className="text-[#a1a1a1] text-sm leading-5">Bike · 4 min away · 98% on-time</div>
                      </div>
                      <Avatar className="size-12 border-white/10 border-1 border-solid">
                        <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200" alt="Courier avatar" />
                        <AvatarFallback>MC</AvatarFallback>
                      </Avatar>
                    </div>
                    <div className="grid rounded-2xl bg-neutral-950/50 border-white/10 border-1 border-solid p-4 gap-3">
                      <div className="text-sm leading-5 flex justify-between items-center">
                        <span className="text-[#a1a1a1]">Pickup window</span>
                        <span className="font-semibold text-neutral-50">Now</span>
                      </div>
                      <div className="text-sm leading-5 flex justify-between items-center">
                        <span className="text-[#a1a1a1]">Delivery window</span>
                        <span className="font-semibold text-neutral-50">11 min</span>
                      </div>
                      <div className="text-sm leading-5 flex justify-between items-center">
                        <span className="text-[#a1a1a1]">Route status</span>
                        <span className="font-semibold text-cyan-300">Optimized</span>
                      </div>
                    </div>
                    <Button onClick={() => navigate("/confirmed")} className="font-semibold shadow-[0_0_28px_rgba(34,211,238,0.28)] rounded-2xl bg-neutral-200 text-neutral-900 text-base leading-6 h-12 md:h-14 cursor-pointer">
                      <CheckCircle2 className="size-5 mr-2" />
                      Confirm delivery
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
