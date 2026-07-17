import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  Car,
  ChevronDown,
  CircleCheck,
  Footprints,
  Hand,
  MapPin,
  Menu,
  Package,
  PackageCheck,
  Play,
  Radar as LucideRadar,
  Route,
  Send,
  Truck,
  Users,
  X,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-neutral-950/60 border-white/10 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
        <div className="flex px-4 md:px-8 justify-between items-center w-full h-16">
          <Link to="/" className="flex items-center gap-3 no-underline">
            <div className="size-9 rounded-lg bg-neutral-200 flex justify-center items-center">
              <Zap className="size-5 text-neutral-900" />
            </div>
            <span className="font-semibold text-xl md:text-2xl leading-8 tracking-tight text-neutral-50">
              Livry
            </span>
            <span className="hidden sm:inline uppercase text-[#a1a1a1] text-[10px] tracking-[4.8px] ml-2">
              Community Network
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollTo("platform")} className="text-sm text-[#a1a1a1] hover:text-neutral-50 transition-colors cursor-pointer bg-transparent border-none">Platform</button>
            <button onClick={() => scrollTo("network")} className="text-sm text-[#a1a1a1] hover:text-neutral-50 transition-colors cursor-pointer bg-transparent border-none">Network</button>
            <button onClick={() => scrollTo("how-it-works")} className="text-sm text-[#a1a1a1] hover:text-neutral-50 transition-colors cursor-pointer bg-transparent border-none">How it works</button>
            <button onClick={() => scrollTo("couriers")} className="text-sm text-[#a1a1a1] hover:text-neutral-50 transition-colors cursor-pointer bg-transparent border-none">For couriers</button>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">
              Log in
            </Link>
            <Link to="/signup" className="no-underline">
              <Button className="rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-6 py-2 gap-2 cursor-pointer">
                <Send className="size-4" />
                Start delivering
              </Button>
            </Link>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden size-10 flex items-center justify-center rounded-full bg-white/5 text-neutral-50 border-white/10 border cursor-pointer"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-xl flex flex-col p-6 md:hidden">
          <div className="flex justify-between items-center mb-8">
            <Link to="/" className="flex items-center gap-3 no-underline" onClick={() => setMenuOpen(false)}>
              <div className="size-9 rounded-lg bg-neutral-200 flex justify-center items-center">
                <Zap className="size-5 text-neutral-900" />
              </div>
              <span className="font-semibold text-2xl text-neutral-50">Livry</span>
            </Link>
            <button onClick={() => setMenuOpen(false)} className="size-10 flex items-center justify-center rounded-full bg-white/5 text-neutral-50 border-white/10 border cursor-pointer">
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-2">
            <button onClick={() => scrollTo("platform")} className="text-lg px-4 py-3 rounded-xl text-[#a1a1a1] hover:text-neutral-50 hover:bg-white/5 text-left cursor-pointer bg-transparent border-none">Platform</button>
            <button onClick={() => scrollTo("network")} className="text-lg px-4 py-3 rounded-xl text-[#a1a1a1] hover:text-neutral-50 hover:bg-white/5 text-left cursor-pointer bg-transparent border-none">Network</button>
            <button onClick={() => scrollTo("how-it-works")} className="text-lg px-4 py-3 rounded-xl text-[#a1a1a1] hover:text-neutral-50 hover:bg-white/5 text-left cursor-pointer bg-transparent border-none">How it works</button>
            <button onClick={() => scrollTo("couriers")} className="text-lg px-4 py-3 rounded-xl text-[#a1a1a1] hover:text-neutral-50 hover:bg-white/5 text-left cursor-pointer bg-transparent border-none">For couriers</button>
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Link to="/login" onClick={() => setMenuOpen(false)} className="no-underline">
              <Button variant="outline" className="w-full rounded-full bg-neutral-900/30 text-neutral-50 border-white/10 border h-12 text-base cursor-pointer">Log in</Button>
            </Link>
            <Link to="/signup" onClick={() => setMenuOpen(false)} className="no-underline">
              <Button className="w-full rounded-full bg-neutral-200 text-neutral-900 h-12 text-base gap-2 cursor-pointer">
                <Send className="size-4" /> Start delivering
              </Button>
            </Link>
          </div>
        </div>
      )}

      <section className="relative w-full min-h-[80vh] md:h-225 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1599060052009-24d6d0b0161c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwbmlnaHQlMjBjaXR5JTIwc3RyZWV0JTIwbmVvbnxlbnwxfDB8fHwxNzg0Mjc2MzQ5fDA&ixlib=rb-4.1.0&q=80&w=400"
          alt="Futuristic neon city street"
          className="object-cover absolute inset-0 w-full h-full"
        />
        <div className="bg-[linear-gradient(180deg,oklch(0.145_0_0/.7),oklch(0.145_0_0/.4),oklch(0.145_0_0/.95))] absolute inset-0" />
        <div className="bg-[radial-gradient(circle_at_50%_40%,transparent,oklch(0.145_0_0/.6))] absolute inset-0" />
        <div className="[background-image:linear-gradient(oklch(1_0_0/.04)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.04)_1px,transparent_1px)] [background-size:60px_60px] absolute inset-0" />
        <div className="relative z-10 text-center flex px-4 md:px-12 flex-col justify-center items-center h-full py-20 md:py-0">
          <Badge
            variant="outline"
            className="backdrop-blur-md uppercase rounded-full bg-neutral-900/40 text-[#a1a1a1] text-xs leading-4 tracking-[4px] border-white/10 border-0 border-solid mb-6 md:mb-8 px-4 py-1.5 gap-2"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-[#00bc7d]" />
            Live dispatch · 12,483 couriers active
          </Badge>
          <h1 className="max-w-5xl font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight md:leading-17 tracking-tight mb-4 md:mb-6">
            Anyone, with anything,
            <br />
            <span className="text-[#a1a1a1]">can deliver.</span>
          </h1>
          <p className="max-w-xl leading-relaxed text-[#a1a1a1] text-base md:text-lg leading-7 mb-8 md:mb-10 px-4">
            Your neighbor. Your bike. Your city, delivering. A
            community-powered network where every wheel and every step moves
            the things people need.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <Button onClick={() => scrollTo("how-it-works")} className="transition-all duration-700 rounded-full bg-neutral-200 text-neutral-900 text-base leading-6 px-8 py-4 gap-2 cursor-pointer w-full sm:w-auto">
              <Play className="size-4" />
              Watch the story
            </Button>
            <Link to="/signup" className="no-underline w-full sm:w-auto">
              <Button
                variant="outline"
                className="backdrop-blur-md transition-all duration-700 rounded-full bg-neutral-900/30 text-base leading-6 border-white/10 border-0 border-solid px-8 py-4 gap-2 cursor-pointer w-full sm:w-auto"
              >
                Join the network
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
        <div className="z-20 hidden lg:block absolute left-12 bottom-40 w-72">
          <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/40 border-white/10 border-0 border-solid p-4 gap-3">
            <CardHeader className="p-0 flex-row justify-between items-center gap-1">
              <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[3.2px]">Incoming job</span>
              <span className="size-2 animate-pulse rounded-full bg-[#fe9a00]" />
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-lg bg-neutral-800 flex justify-center items-center">
                  <Package className="size-4 text-neutral-50" />
                </div>
                <div>
                  <p className="font-medium text-sm leading-5">Groceries · 2.1 km</p>
                  <p className="text-[#a1a1a1] text-xs leading-4">Matched in 0.8s</p>
                </div>
              </div>
              <div className="flex pt-1 items-center gap-2">
                <Bike className="size-3.5 text-[#00bc7d]" />
                <span className="text-[#a1a1a1] text-xs leading-4">Nearest courier: Maya · 4 min away</span>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="z-20 hidden lg:block absolute right-12 bottom-40 w-72">
          <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/40 border-white/10 border-0 border-solid p-4 gap-3">
            <CardHeader className="p-0 flex-row justify-between items-center gap-1">
              <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[3.2px]">Route locked</span>
              <Route className="size-3.5 text-[#1447e6]" />
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-[#ff2056]" />
                <div className="bg-[linear-gradient(90deg,oklch(0.645_0.246_16.439),oklch(0.696_0.17_162.48))] flex-1 h-px" />
                <CircleCheck className="size-4 text-[#00bc7d]" />
              </div>
              <p className="text-[#a1a1a1] text-xs leading-4">ETA 11 min · optimized across 3 riders</p>
            </CardContent>
          </Card>
        </div>
        <div className="left-1/2 -translate-x-1/2 z-20 text-[#a1a1a1] flex absolute bottom-6 md:bottom-10 flex-col items-center gap-2">
          <span className="uppercase text-[10px] tracking-[4.8px]">Scroll to mobilize</span>
          <ChevronDown className="size-5 animate-bounce" />
        </div>
      </section>

      <section id="platform" className="relative px-4 md:px-8 lg:px-12 py-16 md:py-24 w-full">
        <div className="[background-image:linear-gradient(oklch(1_0_0/.03)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.03)_1px,transparent_1px)] [background-size:80px_80px] absolute inset-0" />
        <div className="relative max-w-3xl mb-10 md:mb-16">
          <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">01 — The community mobilizes</span>
          <h2 className="font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight mt-4">
            Anything with wheels or legs
            <span className="text-[#a1a1a1]">, becomes the network.</span>
          </h2>
          <p className="leading-relaxed text-[#a1a1a1] text-base md:text-lg leading-7 mt-4 md:mt-6">
            Every delivery mode rendered in realtime 3D — swapping seamlessly as jobs flow in from all directions, matched instantly to the closest capable neighbor.
          </p>
        </div>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <Card className="relative group rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1550242499-b5171f56de56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHwzZCUyMHdpcmVmcmFtZSUyMGNhciUyMHJlbmRlciUyMGRhcmt8ZW58MXwwfHx8MTc4NDI3NjM0OXww&ixlib=rb-4.1.0&q=80&w=400" alt="Wireframe car" className="object-cover transition-transform duration-700 opacity-80 w-full h-48 md:h-72" />
            <div className="bg-[linear-gradient(180deg,transparent,oklch(0.205_0_0/.95))] absolute inset-0" />
            <div className="absolute left-0 bottom-0 p-4 md:p-6">
              <div className="flex mb-1 items-center gap-2">
                <Car className="size-5 text-[#1447e6]" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Car</span>
              </div>
              <p className="font-medium text-lg md:text-xl leading-7">Long-haul cargo runs</p>
            </div>
          </Card>
          <Card className="relative group rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1640957517313-74e5bf9a6b86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMGNvdXJpZXIlMjBvbiUyMGJpa2UlMjBjaXR5JTIwbmlnaHR8ZW58MXwwfHx8MTc4NDI3NjM0OHww&ixlib=rb-4.1.0&q=80&w=400" alt="Bike courier" className="object-cover transition-transform duration-700 opacity-80 w-full h-48 md:h-72" />
            <div className="bg-[linear-gradient(180deg,transparent,oklch(0.205_0_0/.95))] absolute inset-0" />
            <div className="absolute left-0 bottom-0 p-4 md:p-6">
              <div className="flex mb-1 items-center gap-2">
                <Bike className="size-5 text-[#00bc7d]" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Bike</span>
              </div>
              <p className="font-medium text-lg md:text-xl leading-7">Zero-emission city hops</p>
            </div>
          </Card>
          <Card className="relative group rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1782105253398-1292633d88df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwcmlkZXIlMjBuZW9uJTIwY2l0eXxlbnwxfDF8fHwxNzg0Mjc2MzQ4fDA&ixlib=rb-4.1.0&q=80&w=400" alt="Motorcycle rider" className="object-cover transition-transform duration-700 opacity-80 w-full h-48 md:h-72" />
            <div className="bg-[linear-gradient(180deg,transparent,oklch(0.205_0_0/.95))] absolute inset-0" />
            <div className="absolute left-0 bottom-0 p-4 md:p-6">
              <div className="flex mb-1 items-center gap-2">
                <Zap className="size-5 text-[#fe9a00]" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Moped</span>
              </div>
              <p className="font-medium text-lg md:text-xl leading-7">Fast rush-hour dashes</p>
            </div>
          </Card>
          <Card className="rounded-3xl bg-neutral-800 border-white/10 border-0 border-solid flex p-4 md:p-6 flex-col justify-between gap-3">
            <CardHeader className="p-0 gap-2">
              <Truck className="size-6 text-[#ad46ff]" />
              <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Truck</span>
            </CardHeader>
            <CardContent className="p-0 gap-1">
              <p className="font-medium text-xl md:text-2xl leading-8">Bulk &amp; heavy freight</p>
              <p className="text-[#a1a1a1] text-sm leading-5">Pooled community loads, one clean route.</p>
            </CardContent>
          </Card>
          <Card className="rounded-3xl bg-neutral-800 border-white/10 border-0 border-solid flex p-4 md:p-6 flex-col justify-between gap-3">
            <CardHeader className="p-0 gap-2">
              <Truck className="size-6 text-[#ff2056]" />
              <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Tricycle</span>
            </CardHeader>
            <CardContent className="p-0 gap-1">
              <p className="font-medium text-xl md:text-2xl leading-8">Tight-alley agility</p>
              <p className="text-[#a1a1a1] text-sm leading-5">Perfect for dense old-town cores.</p>
            </CardContent>
          </Card>
          <Card className="relative group rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1613048286755-37d7800b04ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxydW5uZXIlMjBtb3Rpb24lMjBuaWdodCUyMGNpdHl8ZW58MXwxfHx8MTc4NDI3NjM0OHww&ixlib=rb-4.1.0&q=80&w=400" alt="Runner courier" className="object-cover transition-transform duration-700 opacity-80 w-full h-40 md:h-56" />
            <div className="bg-[linear-gradient(180deg,transparent,oklch(0.205_0_0/.95))] absolute inset-0" />
            <div className="absolute left-0 bottom-0 p-4 md:p-6">
              <div className="flex mb-1 items-center gap-2">
                <Footprints className="size-5 text-[#00bc7d]" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Walker / Runner</span>
              </div>
              <p className="font-medium text-lg md:text-xl leading-7">Last-100-metre human touch</p>
            </div>
          </Card>
        </div>
      </section>

      <section id="network" className="relative px-4 md:px-8 lg:px-12 py-16 md:py-24 w-full">
        <div className="bg-[radial-gradient(circle_at_70%_30%,oklch(0.488_0.243_264.376/.12),transparent_60%)] absolute inset-0" />
        <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-16">
          <div>
            <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">02 — The network comes alive</span>
            <h2 className="font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight mt-4">
              Deliveries pinging in from
              <br />
              all directions.
            </h2>
            <p className="leading-relaxed max-w-lg text-[#a1a1a1] text-base md:text-lg leading-7 mt-4 md:mt-6">
              Particle trails, glowing wireframes and abstract motion visualize a living dispatch network — every request matched instantly to the nearest capable person.
            </p>
            <div className="grid grid-cols-3 mt-6 md:mt-10 gap-4 md:gap-6">
              <div>
                <p className="font-semibold text-2xl md:text-4xl leading-10">0.8s</p>
                <p className="text-[#a1a1a1] text-xs md:text-sm leading-5 mt-1">Avg match time</p>
              </div>
              <div>
                <p className="font-semibold text-[#00bc7d] text-2xl md:text-4xl leading-10">98%</p>
                <p className="text-[#a1a1a1] text-xs md:text-sm leading-5 mt-1">On-time rate</p>
              </div>
              <div>
                <p className="font-semibold text-2xl md:text-4xl leading-10">142</p>
                <p className="text-[#a1a1a1] text-xs md:text-sm leading-5 mt-1">Cities live</p>
              </div>
            </div>
            <Link to="/signup" className="no-underline">
              <Button className="transition-all duration-700 rounded-full bg-neutral-200 text-neutral-900 mt-6 md:mt-10 px-8 py-4 gap-2 cursor-pointer">
                Explore the map
                <ArrowUpRight className="size-4" />
              </Button>
            </Link>
          </div>
          <Card className="relative rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 h-64 md:h-135 overflow-hidden">
            <img src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png" alt="Live dispatch map" className="object-cover opacity-40 absolute inset-0 w-full h-full" />
            <div className="bg-[radial-gradient(circle_at_50%_50%,transparent,oklch(0.205_0_0/.9))] absolute inset-0" />
            <div className="[background-image:linear-gradient(oklch(1_0_0/.05)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.05)_1px,transparent_1px)] [background-size:48px_48px] absolute inset-0" />
            <div className="size-3 animate-ping shadow-[0_0_20px_4px_oklch(0.645_0.246_16.439/.6)] rounded-full bg-[#ff2056] absolute left-[20%] top-[20%]" />
            <div className="size-3 animate-ping shadow-[0_0_20px_4px_oklch(0.696_0.17_162.48/.6)] rounded-full bg-[#00bc7d] absolute right-[25%] top-[45%]" />
            <div className="size-3 animate-ping shadow-[0_0_20px_4px_oklch(0.488_0.243_264.376/.6)] rounded-full bg-[#1447e6] absolute left-[40%] bottom-[25%]" />
            <div className="size-3 animate-ping shadow-[0_0_20px_4px_oklch(0.769_0.188_70.08/.6)] rounded-full bg-[#fe9a00] absolute right-[20%] bottom-[20%]" />
            <div className="z-10 absolute left-4 md:left-6 top-4 md:top-6 hidden sm:block">
              <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/50 border-white/10 border-0 border-solid p-3 gap-2 w-48 md:w-56">
                <CardHeader className="p-0 flex-row justify-between items-center gap-0">
                  <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[3.2px]">Active matches</span>
                  <LucideRadar className="size-3.5 text-[#00bc7d]" />
                </CardHeader>
                <CardContent className="p-0 gap-2">
                  <div className="flex items-center gap-2">
                    <div className="-space-x-2 flex">
                      <img src="https://images.unsplash.com/photo-1625241152315-4a698f74ceb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlcnNvbiUyMGRpdmVyc2UlMjBzbWlsaW5nfGVufDF8Mnx8fDE3ODQyNzYzNDl8MA&ixlib=rb-4.1.0&q=80&w=400" alt="Courier" className="size-7 object-cover rounded-full border-neutral-900 border-2 border-solid" />
                      <img src="https://images.unsplash.com/flagged/photo-1572262009391-26245adccf02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHlvdW5nJTIwbWFuJTIwZGVsaXZlcnl8ZW58MXwyfHx8MTc4NDI3NjM0OXww&ixlib=rb-4.1.0&q=80&w=400" alt="Courier" className="size-7 object-cover rounded-full border-neutral-900 border-2 border-solid" />
                      <img src="https://images.unsplash.com/photo-1678270661801-70aa9aedd489?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHdvbWFuJTIwY3ljbGlzdHxlbnwxfDJ8fHwxNzg0Mjc2MzQ5fDA&ixlib=rb-4.1.0&q=80&w=400" alt="Courier" className="size-7 object-cover rounded-full border-neutral-900 border-2 border-solid" />
                    </div>
                    <span className="font-medium text-sm leading-5">+37 nearby</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="z-10 absolute right-4 md:right-6 bottom-4 md:bottom-6 hidden sm:block">
              <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/50 border-white/10 border-0 border-solid p-3 gap-1 w-44 md:w-52">
                <CardHeader className="p-0 flex-row items-center gap-2">
                  <CircleCheck className="size-4 text-[#00bc7d]" />
                  <span className="font-medium text-sm leading-5">Delivery complete</span>
                </CardHeader>
                <CardContent className="p-0 gap-0">
                  <p className="text-[#a1a1a1] text-xs leading-4">Handed off by a neighbor · 9 min</p>
                </CardContent>
              </Card>
            </div>
          </Card>
        </div>
      </section>

      <section id="how-it-works" className="relative px-4 md:px-8 lg:px-12 py-16 md:py-24 w-full">
        <div className="[background-image:linear-gradient(oklch(1_0_0/.03)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.03)_1px,transparent_1px)] [background-size:80px_80px] absolute inset-0" />
        <div className="relative text-center mb-10 md:mb-16">
          <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">03 — Delivery complete</span>
          <h2 className="font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight mt-4">From request to doorstep, in three moves.</h2>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <Card className="rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-6 md:p-8 gap-4">
            <CardHeader className="p-0 gap-3">
              <div className="size-12 rounded-2xl bg-neutral-800 flex justify-center items-center">
                <Hand className="size-6 text-[#ff2056]" />
              </div>
              <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Step one</span>
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <p className="font-medium text-xl md:text-2xl leading-8">Someone needs something</p>
              <p className="leading-relaxed text-[#a1a1a1] text-sm leading-5">A tap creates a job. Livry reads location, size and urgency in an instant.</p>
            </CardContent>
          </Card>
          <Card className="rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-6 md:p-8 gap-4">
            <CardHeader className="p-0 gap-3">
              <div className="size-12 rounded-2xl bg-neutral-800 flex justify-center items-center">
                <Users className="size-6 text-[#00bc7d]" />
              </div>
              <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Step two</span>
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <p className="font-medium text-xl md:text-2xl leading-8">The community mobilizes</p>
              <p className="leading-relaxed text-[#a1a1a1] text-sm leading-5">Nearby neighbors — on wheels or on foot — are matched by proximity and mode.</p>
            </CardContent>
          </Card>
          <Card className="border-transparent rounded-3xl bg-neutral-200 text-neutral-900 p-6 md:p-8 gap-4">
            <CardHeader className="p-0 gap-3">
              <div className="size-12 rounded-2xl bg-neutral-900/10 flex justify-center items-center">
                <PackageCheck className="size-6" />
              </div>
              <span className="uppercase opacity-70 text-xs leading-4 tracking-[3.2px]">Step three</span>
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <p className="font-medium text-xl md:text-2xl leading-8">Delivery complete</p>
              <p className="leading-relaxed opacity-70 text-sm leading-5">Real-time tracking, a friendly handoff, and a stronger city with every drop.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="couriers" className="relative px-4 md:px-8 lg:px-12 py-20 md:py-32 w-full">
        <div className="bg-[radial-gradient(ellipse_at_center,oklch(0.696_0.17_162.48/.12),transparent_70%)] absolute inset-0" />
        <div className="relative max-w-4xl text-center mx-auto">
          <h2 className="font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight md:leading-[63px] tracking-tight">
            Your neighbor. Your bike.
            <br />
            <span className="text-[#a1a1a1]">Your city, delivering.</span>
          </h2>
          <p className="max-w-xl leading-relaxed text-[#a1a1a1] text-base md:text-lg leading-7 mx-auto mt-6 md:mt-8">
            Join a living network built on community, speed and access. Deliver on your terms — with anything you've got.
          </p>
          <div className="flex flex-col sm:flex-row mt-8 md:mt-12 justify-center items-center gap-3 sm:gap-4">
            <Link to="/signup" className="no-underline w-full sm:w-auto">
              <Button className="transition-all duration-700 rounded-full bg-neutral-200 text-neutral-900 text-base leading-6 px-10 py-4 gap-2 cursor-pointer w-full sm:w-auto">
                <Zap className="size-4" />
                Become a courier
              </Button>
            </Link>
            <Link to="/request" className="no-underline w-full sm:w-auto">
              <Button
                variant="outline"
                className="backdrop-blur-md transition-all duration-700 rounded-full bg-neutral-900/30 text-base leading-6 border-white/10 border-0 border-solid px-10 py-4 cursor-pointer w-full sm:w-auto"
              >
                Request a delivery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-white/10 border-t-1 border-r-0 border-b-0 border-l-0 border-solid p-6 md:p-12 w-full">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-neutral-200 flex justify-center items-center">
              <Zap className="size-4 text-neutral-900" />
            </div>
            <span className="font-semibold text-lg leading-7">Livry</span>
          </div>
          <div className="text-[#a1a1a1] text-sm leading-5 flex flex-wrap justify-center items-center gap-4 md:gap-8">
            <button onClick={() => scrollTo("platform")} className="transition-colors duration-500 hover:text-neutral-50 cursor-pointer bg-transparent border-none text-[#a1a1a1] text-sm leading-5">Platform</button>
            <button onClick={() => scrollTo("network")} className="transition-colors duration-500 hover:text-neutral-50 cursor-pointer bg-transparent border-none text-[#a1a1a1] text-sm leading-5">Network</button>
            <button onClick={() => scrollTo("how-it-works")} className="transition-colors duration-500 hover:text-neutral-50 cursor-pointer bg-transparent border-none text-[#a1a1a1] text-sm leading-5">How it works</button>
            <button onClick={() => scrollTo("couriers")} className="transition-colors duration-500 hover:text-neutral-50 cursor-pointer bg-transparent border-none text-[#a1a1a1] text-sm leading-5">For couriers</button>
            <button onClick={() => scrollTo("contact")} className="transition-colors duration-500 hover:text-neutral-50 cursor-pointer bg-transparent border-none text-[#a1a1a1] text-sm leading-5">Contact</button>
          </div>
          <p className="text-[#a1a1a1] text-xs leading-4">© 2026 Livry Network · Anything, delivered.</p>
        </div>
      </footer>
    </div>
  );
}
