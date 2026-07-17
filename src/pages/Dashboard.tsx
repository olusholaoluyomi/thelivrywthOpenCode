import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  Bike,
  CarFront,
  Clock3,
  Footprints,
  ListFilter,
  MapPinned,
  Navigation2,
  PackageCheck,
  Radio,
  Route,
  Scooter,
  Sparkles,
  Star,
  Truck,
  User,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import MobileMenu from "@/components/MobileMenu";

export default function Dashboard() {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(false);

  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <div className="relative min-h-screen bg-neutral-950 text-neutral-50">
        <div className="pointer-events-none opacity-30 bg-white/4 absolute inset-0" />
        <div className="pointer-events-none bg-cyan-400/16 absolute inset-0" />
        <header className="sticky z-50 backdrop-blur-xl bg-neutral-950/70 border-white/60 border-t-0 border-r-0 border-b-1 border-l-0 border-solid top-0">
          <div className="max-w-[1920px] flex mx-auto px-4 md:px-8 justify-between items-center w-full h-20">
            <div className="flex items-center gap-3">
              <div className="size-9 shadow-[0_0_24px_rgba(34,211,238,0.12)] rounded-full bg-neutral-900 border-white/10 border-1 border-solid flex justify-center items-center">
                <Sparkles className="size-4 text-cyan-300" />
              </div>
              <div className="leading-none flex flex-col">
                <span className="font-semibold text-base md:text-lg leading-7 tracking-tight">Livry</span>
                <span className="hidden sm:inline uppercase text-[#a1a1a1] text-[10px] tracking-[5.6px]">Courier Network</span>
              </div>
            </div>
            <nav className="hidden md:flex text-[#a1a1a1] text-sm leading-5 items-center gap-8">
              <Link to="/" className="transition-colors hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Platform</Link>
              <Link to="/request" className="transition-colors hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Modes</Link>
              <span className="font-semibold text-neutral-50 border-cyan-400 border-t-0 border-r-0 border-b-1 border-l-0 border-solid pb-1">Network</span>
              <Link to="/tracking" className="transition-colors hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Story</Link>
              <Link to="/bidding" className="transition-colors hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Cities</Link>
            </nav>
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-3">
                <div className="backdrop-blur-xl rounded-full bg-neutral-900/80 border-white/10 border-1 border-solid flex px-3 py-2 items-center gap-3">
                  <div className="size-8 rounded-full bg-neutral-800 border-white/10 border-1 border-solid flex justify-center items-center overflow-hidden">
                    <User className="size-4 text-[#a1a1a1]" />
                  </div>
                  <div className="leading-none flex flex-col">
                    <span className="font-medium text-xs leading-4">Maya R.</span>
                    <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[4.48px]">Courier</span>
                  </div>
                </div>
              </div>
              <Button onClick={() => setIsOnline(!isOnline)} className={`shadow-[0_0_28px_rgba(255,255,255,0.08)] rounded-full px-5 cursor-pointer ${isOnline ? "bg-emerald-500 text-neutral-900" : "bg-neutral-200 text-neutral-900"}`}>
                <Radio className="size-4 mr-2" />
                {isOnline ? "Go offline" : "Go online"}
              </Button>
              <MobileMenu navItems={[{ label: "Home", path: "/" }, { label: "Request Delivery", path: "/request" }, { label: "Live Tracking", path: "/tracking" }, { label: "Dashboard", path: "/dashboard" }, { label: "Bidding", path: "/bidding" }]} />
            </div>
          </div>
        </header>
        <main className="max-w-[1920px] flex flex-col lg:flex-row mx-auto px-4 md:px-8 py-4 md:py-6 gap-4 md:gap-6 w-full">
          <aside className="shrink-0 backdrop-blur-xl rounded-3xl bg-neutral-900/70 border-white/10 border-1 border-solid p-6 w-full lg:w-80">
            <div className="flex mb-6 justify-between items-center">
              <div>
                <p className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Courier dashboard</p>
                <h2 className="font-semibold text-2xl leading-8 tracking-tight mt-2">Today</h2>
              </div>
              <div className="size-10 shadow-[0_0_24px_rgba(34,211,238,0.18)] rounded-full bg-cyan-400/10 text-cyan-300 border-cyan-400/30 border-1 border-solid flex justify-center items-center">
                <Activity className="size-5" />
              </div>
            </div>
            <div className="space-y-4">
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardHeader className="p-0 gap-2">
                  <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px] flex items-center gap-2">
                    <Wallet className="size-4 text-cyan-300" />
                    Today&apos;s earnings
                  </div>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <div className="font-semibold text-cyan-300 text-3xl leading-9">$184.20</div>
                  <p className="text-[#a1a1a1] text-sm leading-5">+12% from yesterday</p>
                </CardContent>
              </Card>
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardHeader className="p-0 gap-2">
                  <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px] flex items-center gap-2">
                    <PackageCheck className="size-4 text-emerald-300" />
                    Deliveries completed
                  </div>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <div className="font-semibold text-emerald-300 text-3xl leading-9">27</div>
                  <p className="text-[#a1a1a1] text-sm leading-5">4 in the last hour</p>
                </CardContent>
              </Card>
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardHeader className="p-0 gap-2">
                  <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px] flex items-center gap-2">
                    <Star className="size-4 text-amber-300" />
                    Average rating
                  </div>
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <div className="font-semibold text-amber-300 text-3xl leading-9">4.98</div>
                  <p className="text-[#a1a1a1] text-sm leading-5">Top 2% in your city</p>
                </CardContent>
              </Card>
            </div>
          </aside>
          <section className="relative min-h-[400px] lg:min-h-[920px] backdrop-blur-xl rounded-4xl bg-neutral-900/50 border-white/10 border-1 border-solid p-6 flex-1 overflow-hidden">
            <div className="bg-cyan-400/14 absolute inset-0" />
            <div className="relative rounded-[28px] bg-neutral-950/40 border-white/10 border-1 border-solid p-5 h-full">
              <div className="rounded-[28px] absolute inset-0 overflow-hidden">
                <img src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png" alt="Live city map" className="object-cover opacity-55 w-full h-full" />
                <div className="bg-slate-950/20 absolute inset-0" />
                <div className="opacity-40 bg-cyan-400/8 absolute inset-0" />
              </div>
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <Card className="backdrop-blur-xl shadow-[0_0_40px_rgba(34,211,238,0.08)] rounded-2xl bg-neutral-900/80 border-cyan-400/20 border-0 border-solid p-4 w-full md:w-80">
                    <CardHeader className="p-0 gap-2">
                      <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px] flex items-center gap-2">
                        <MapPinned className="size-4 text-cyan-300" />
                        Incoming job
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-semibold text-lg leading-7">Groceries pickup</div>
                          <div className="text-[#a1a1a1] text-sm leading-5">2.1 km · Downtown</div>
                        </div>
                        <div className="font-medium rounded-full bg-emerald-400/10 text-emerald-300 text-sm leading-5 border-emerald-400/30 border-1 border-solid px-3 py-1">$14.80</div>
                      </div>
                      <div className="text-[#a1a1a1] text-xs leading-4 flex items-center gap-2">
                        <Clock3 className="size-4 text-cyan-300" />
                        ETA 11 min · optimized for bike or moped
                      </div>
                      <div className="flex pt-1 gap-3">
                        <Button onClick={() => navigate("/tracking")} className="rounded-full bg-neutral-200 text-neutral-900 flex-1 cursor-pointer">Accept</Button>
                        <Button onClick={() => alert("Job declined")} variant="outline" className="rounded-full bg-neutral-950/40 text-neutral-50 border-white/10 border-0 border-solid flex-1 cursor-pointer">Decline</Button>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/70 border-white/10 border-0 border-solid p-4 w-full md:w-65">
                    <CardHeader className="p-0 gap-2">
                      <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px] flex items-center gap-2">
                        <Route className="size-4 text-cyan-300" />
                        Live route
                      </div>
                    </CardHeader>
                    <CardContent className="p-0 gap-3">
                      <div className="text-sm leading-5 flex justify-between items-center">
                        <span className="text-[#a1a1a1]">Distance</span>
                        <span className="font-medium">2.1 km</span>
                      </div>
                      <div className="rounded-full bg-neutral-800/40 h-2">
                        <div className="w-[68%] shadow-[0_0_18px_rgba(34,211,238,0.35)] rounded-full bg-cyan-400/90 h-2" />
                      </div>
                      <div className="text-[#a1a1a1] text-xs leading-4 flex items-center gap-2">
                        <Navigation2 className="size-4 text-emerald-300" />3 nearby couriers pinged
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-end gap-4 md:gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="backdrop-blur-xl rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4">
                      <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Pins</div>
                      <div className="font-semibold text-cyan-300 text-2xl leading-8 mt-2">18</div>
                    </div>
                    <div className="backdrop-blur-xl rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4">
                      <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Active routes</div>
                      <div className="font-semibold text-emerald-300 text-2xl leading-8 mt-2">7</div>
                    </div>
                    <div className="backdrop-blur-xl rounded-2xl bg-neutral-900/70 border-white/10 border-1 border-solid p-4">
                      <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Nearby couriers</div>
                      <div className="font-semibold text-amber-300 text-2xl leading-8 mt-2">42</div>
                    </div>
                  </div>
                  <div className="hidden md:flex backdrop-blur-xl rounded-full bg-neutral-900/70 border-white/10 border-1 border-solid px-4 py-3 items-center gap-3">
                    <div className="-space-x-2 flex">
                      <div className="size-8 rounded-full bg-cyan-400/30 border-neutral-950 border-1 border-solid" />
                      <div className="size-8 rounded-full bg-emerald-400/30 border-neutral-950 border-1 border-solid" />
                      <div className="size-8 rounded-full bg-amber-400/30 border-neutral-950 border-1 border-solid" />
                    </div>
                    <div className="text-[#a1a1a1] text-sm leading-5">
                      <span className="font-medium text-neutral-50">+37 nearby</span> matching now
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <aside className="shrink-0 backdrop-blur-xl rounded-3xl bg-neutral-900/70 border-white/10 border-1 border-solid p-6 w-full lg:w-90">
            <div className="flex mb-5 justify-between items-center">
              <div>
                <p className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Available jobs</p>
                <h2 className="font-semibold text-2xl leading-8 tracking-tight mt-2">Nearby</h2>
              </div>
              <ListFilter className="size-5 text-[#a1a1a1]" />
            </div>
            <div className="space-y-4 overflow-hidden">
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardContent className="p-0 gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-cyan-400/10 text-cyan-300 border-cyan-400/20 border-1 border-solid flex justify-center items-center">
                        <CarFront className="size-5" />
                      </div>
                      <div>
                        <div className="font-medium">Long-haul cargo run</div>
                        <div className="text-[#a1a1a1] text-sm leading-5">Car · 8.4 km · 24 min</div>
                      </div>
                    </div>
                    <div className="text-right text-emerald-300">$28</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardContent className="p-0 gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-emerald-400/10 text-emerald-300 border-emerald-400/20 border-1 border-solid flex justify-center items-center">
                        <Bike className="size-5" />
                      </div>
                      <div>
                        <div className="font-medium">Zero-emission city hop</div>
                        <div className="text-[#a1a1a1] text-sm leading-5">Bike · 1.9 km · 9 min</div>
                      </div>
                    </div>
                    <div className="text-right text-emerald-300">$12</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardContent className="p-0 gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-amber-400/10 text-amber-300 border-amber-400/20 border-1 border-solid flex justify-center items-center">
                        <Scooter className="size-5" />
                      </div>
                      <div>
                        <div className="font-medium">Fast rush-hour dash</div>
                        <div className="text-[#a1a1a1] text-sm leading-5">Moped · 3.2 km · 12 min</div>
                      </div>
                    </div>
                    <div className="text-right text-emerald-300">$16</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardContent className="p-0 gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-fuchsia-400/10 text-fuchsia-300 border-fuchsia-400/20 border-1 border-solid flex justify-center items-center">
                        <Truck className="size-5" />
                      </div>
                      <div>
                        <div className="font-medium">Bulk freight transfer</div>
                        <div className="text-[#a1a1a1] text-sm leading-5">Truck · 12.6 km · 31 min</div>
                      </div>
                    </div>
                    <div className="text-right text-emerald-300">$42</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardContent className="p-0 gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-rose-400/10 text-rose-300 border-rose-400/20 border-1 border-solid flex justify-center items-center">
                        <Bike className="size-5" />
                      </div>
                      <div>
                        <div className="font-medium">Tight-alley tricycle run</div>
                        <div className="text-[#a1a1a1] text-sm leading-5">Tricycle · 2.7 km · 14 min</div>
                      </div>
                    </div>
                    <div className="text-right text-emerald-300">$15</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 gap-4">
                <CardContent className="p-0 gap-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-cyan-400/10 text-cyan-300 border-cyan-400/20 border-1 border-solid flex justify-center items-center">
                        <Footprints className="size-5" />
                      </div>
                      <div>
                        <div className="font-medium">Last-100m handoff</div>
                        <div className="text-[#a1a1a1] text-sm leading-5">Walker · 0.8 km · 6 min</div>
                      </div>
                    </div>
                    <div className="text-right text-emerald-300">$9</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
