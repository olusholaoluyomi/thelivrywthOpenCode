import { Link } from "react-router-dom";
import {
  Bike,
  CheckCircle2,
  MapPinned,
  MessageCircle,
  Navigation,
  ReceiptText,
  Route,
  Send,
  Sparkles,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DeliveryConfirmed() {
  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <div className="relative min-h-screen bg-neutral-950 text-neutral-50 overflow-hidden">
        <div className="pointer-events-none bg-cyan-400/10 absolute inset-0" />
        <div className="pointer-events-none bg-white absolute inset-0" />
        <header className="sticky z-50 backdrop-blur-xl bg-neutral-950/80 border-white/10 border-t-0 border-r-0 border-b-1 border-l-0 border-solid top-0">
          <div className="max-w-[1920px] flex mx-auto px-4 md:px-8 justify-between items-center w-full h-20">
            <div className="flex items-center gap-4">
              <div className="size-9 shadow-[0_0_30px_rgba(34,211,238,0.22)] rounded-full bg-neutral-200 text-neutral-900 flex justify-center items-center">
                <Sparkles className="size-4" />
              </div>
              <div className="leading-none flex flex-col">
                <span className="font-semibold text-lg leading-7 tracking-tight">Livry</span>
                <span className="hidden sm:inline uppercase text-[#a1a1a1] text-[10px] tracking-[5.6px]">Community Network</span>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Platform</Link>
              <Link to="/request" className="font-semibold text-neutral-50 text-sm leading-5 hover:text-white no-underline">Modes</Link>
              <Link to="/dashboard" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Network</Link>
              <Link to="/tracking" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Story</Link>
              <Link to="/bidding" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Cities</Link>
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <div className="rounded-full bg-neutral-900 border-white/10 border-1 border-solid flex px-3 py-2 items-center gap-2">
                <div className="size-7 font-semibold rounded-full bg-neutral-800 text-neutral-50 text-xs leading-4 flex justify-center items-center">AR</div>
                <span className="text-[#a1a1a1] text-sm leading-5">Ari</span>
              </div>
              <Link to="/dashboard" className="no-underline">
              <Button className="font-semibold shadow-[0_0_24px_rgba(34,211,238,0.18)] rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-5 py-2">
                <Send className="size-4 mr-2" />
                My deliveries
              </Button>
            </Link>
            </div>
          </div>
        </header>
        <main className="max-w-[1920px] flex mx-auto p-4 md:p-8 flex-col gap-6 md:gap-8 w-full">
          <section className="grid grid-cols-1 gap-6 md:gap-8">
            <div className="col-span-12">
              <Card className="shadow-2xl shadow-black/30 backdrop-blur-xl rounded-3xl bg-neutral-900/85 border-white/10 border-1 border-solid p-5 md:p-8 gap-4 md:gap-6">
                <CardHeader className="p-0 gap-3">
                  <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px] flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-cyan-400" />
                    Delivery confirmed
                  </div>
                  <CardTitle className="font-semibold text-2xl md:text-4xl leading-tight md:leading-10 tracking-tight">Your delivery is booked.</CardTitle>
                  <CardDescription className="max-w-2xl text-[#a1a1a1] text-sm leading-5">
                    The network has matched your courier and locked the route. You can track progress live, message the courier, or jump back to your deliveries at any time.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid p-0 gap-6">
                  <div className="grid gap-6">
                    <div className="shadow-[0_0_0_1px_rgba(255,255,255,0.02)] rounded-3xl bg-neutral-950/50 border-white/10 border-1 border-solid p-4 md:p-6">
                      <div className="flex justify-between items-start gap-6">
                        <div className="grid gap-2">
                          <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Order summary</div>
                          <div className="font-semibold text-2xl leading-8 tracking-tight">Pickup to drop-off locked</div>
                          <div className="max-w-xl text-[#a1a1a1] text-sm leading-5">12 Mercer St, SoHo, New York → 88 Kent Ave, Williamsburg, Brooklyn</div>
                        </div>
                        <Badge className="rounded-full bg-emerald-500/15 text-emerald-300 px-3 py-1">ETA 11 min</Badge>
                      </div>
                      <div className="grid mt-6 gap-3">
                        <div className="rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4">
                          <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Selected mode</div>
                          <div className="flex mt-2 items-center gap-3">
                            <div className="size-10 rounded-2xl bg-neutral-800 text-neutral-50 flex justify-center items-center">
                              <Bike className="size-5 text-emerald-400" />
                            </div>
                            <div>
                              <div className="font-semibold">Bike</div>
                              <div className="text-[#a1a1a1] text-sm leading-5">Best for fast urban delivery</div>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4">
                          <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Price</div>
                          <div className="flex mt-2 items-end gap-2">
                            <span className="font-semibold text-cyan-300 text-3xl leading-9 tracking-tight">$18.40</span>
                            <span className="text-[#a1a1a1] text-sm leading-5 pb-1">all-in</span>
                          </div>
                        </div>
                        <div className="rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4">
                          <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Matched courier</div>
                          <div className="flex mt-2 items-center gap-3">
                            <Avatar className="size-11 border-white/10 border-1 border-solid">
                              <AvatarImage alt="Courier avatar" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200" />
                              <AvatarFallback>MC</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-semibold">Maya Chen</div>
                              <div className="text-[#a1a1a1] text-sm leading-5">Bike · 4 min away · 98% on-time</div>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4">
                          <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Next step</div>
                          <div className="flex mt-2 items-center gap-3">
                            <div className="size-10 rounded-2xl bg-neutral-800 text-neutral-50 flex justify-center items-center">
                              <Navigation className="size-5 text-cyan-300" />
                            </div>
                            <div>
                              <div className="font-semibold">Track live progress</div>
                              <div className="text-[#a1a1a1] text-sm leading-5">Courier is already moving toward pickup</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid rounded-3xl bg-neutral-950/50 border-white/10 border-1 border-solid p-4 md:p-6 gap-3 md:gap-4">
                      <div className="flex justify-between items-center">
                        <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Actions</div>
                        <Badge className="rounded-full bg-cyan-500/15 text-cyan-300 px-3 py-1">Live tracking ready</Badge>
                      </div>
                      <div className="grid gap-3">
                        <Link to="/tracking" className="no-underline">
                        <Button className="font-semibold shadow-[0_0_28px_rgba(34,211,238,0.22)] rounded-2xl bg-neutral-200 text-neutral-900 text-base leading-6 h-14">
                          <MapPinned className="size-5 mr-2" />
                          Track delivery
                        </Button>
                      </Link>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <Button onClick={() => alert("Messaging feature coming soon")} className="rounded-2xl bg-neutral-900/70 text-neutral-50 border-white/10 border-0 border-solid h-12 cursor-pointer" variant="outline">
                            <MessageCircle className="size-4 mr-2" />
                            Message courier
                          </Button>
                          <Link to="/dashboard" className="no-underline">
                          <Button className="rounded-2xl bg-neutral-900/70 text-neutral-50 border-white/10 border-0 border-solid h-12">
                            <ReceiptText className="size-4 mr-2" />
                            View my deliveries
                          </Button>
                        </Link>
                        </div>
                      </div>
                      <div className="rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4">
                        <div className="text-sm leading-5 flex justify-between items-center">
                          <span className="text-[#a1a1a1]">Pickup window</span>
                          <span className="font-semibold">Now</span>
                        </div>
                        <div className="text-sm leading-5 flex mt-3 justify-between items-center">
                          <span className="text-[#a1a1a1]">Delivery window</span>
                          <span className="font-semibold">11 min</span>
                        </div>
                        <div className="text-sm leading-5 flex mt-3 justify-between items-center">
                          <span className="text-[#a1a1a1]">Route status</span>
                          <span className="font-semibold text-cyan-300">Optimized</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="col-span-12">
              <Card className="shadow-2xl shadow-black/30 backdrop-blur-xl rounded-3xl bg-neutral-900/85 border-white/10 border-1 border-solid p-3 md:p-4 gap-3 md:gap-4 overflow-hidden">
                <CardHeader className="p-2 gap-2">
                  <div className="flex justify-between items-center">
                    <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Live tracking preview</div>
                    <Badge className="rounded-full bg-emerald-500/15 text-emerald-300 px-3 py-1">Courier en route</Badge>
                  </div>
                </CardHeader>
                <CardContent className="relative p-0">
                  <div className="relative aspect-[16/9] rounded-2xl bg-neutral-950 border-white/10 border-1 border-solid overflow-hidden">
                    <img alt="Live tracking map" className="object-cover opacity-85 w-full h-full" src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png" />
                    <div className="bg-slate-950/35 absolute inset-0" />
                    <div className="backdrop-blur-md rounded-full bg-neutral-950/70 text-cyan-300 text-xs leading-4 border-cyan-400/30 border-1 border-solid absolute left-6 top-6 px-3 py-2">
                      <Route className="inline size-3 mr-2" />
                      Route highlighted
                    </div>
                    <div className="backdrop-blur-md rounded-2xl bg-neutral-900/80 border-white/10 border-1 border-solid absolute right-6 bottom-6 p-4">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-full bg-neutral-800 text-neutral-50 flex justify-center items-center">
                          <Bike className="size-4 text-emerald-400" />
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
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
