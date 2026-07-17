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
  Package,
  PackageCheck,
  Play,
  Radar as LucideRadar,
  Route,
  Truck,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <section className="relative w-full h-225 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1599060052009-24d6d0b0161c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwbmlnaHQlMjBjaXR5JTIwc3RyZWV0JTIwbmVvbnxlbnwxfDB8fHwxNzg0Mjc2MzQ5fDA&ixlib=rb-4.1.0&q=80&w=400"
          alt="Futuristic neon city street"
          className="object-cover absolute inset-0 w-full h-full"
        />
        <div className="bg-[linear-gradient(180deg,oklch(0.145_0_0/.7),oklch(0.145_0_0/.4),oklch(0.145_0_0/.95))] absolute inset-0" />
        <div className="bg-[radial-gradient(circle_at_50%_40%,transparent,oklch(0.145_0_0/.6))] absolute inset-0" />
        <div className="[background-image:linear-gradient(oklch(1_0_0/.04)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.04)_1px,transparent_1px)] [background-size:60px_60px] absolute inset-0" />
        <div className="relative z-10 text-center flex px-12 flex-col justify-center items-center h-full">
          <Badge
            variant="outline"
            className="backdrop-blur-md uppercase rounded-full bg-neutral-900/40 text-[#a1a1a1] text-xs leading-4 tracking-[4px] border-white/10 border-0 border-solid mb-8 px-4 py-1.5 gap-2"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-[#00bc7d]" />
            Live dispatch · 12,483 couriers active
          </Badge>
          <h1 className="max-w-5xl font-semibold text-7xl leading-17 tracking-tight mb-6">
            Anyone, with anything,
            <br />
            <span className="text-[#a1a1a1]">can deliver.</span>
          </h1>
          <p className="max-w-xl leading-relaxed text-[#a1a1a1] text-lg leading-7 mb-10">
            Your neighbor. Your bike. Your city, delivering. A
            community-powered network where every wheel and every step moves
            the things people need.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/tracking" className="no-underline">
              <Button className="transition-all duration-700 rounded-full bg-neutral-200 text-neutral-900 text-base leading-6 px-8 py-4 gap-2">
                <Play className="size-4" />
                Watch the story
              </Button>
            </Link>
            <Link to="/signup" className="no-underline">
              <Button
                variant="outline"
                className="backdrop-blur-md transition-all duration-700 rounded-full bg-neutral-900/30 text-base leading-6 border-white/10 border-0 border-solid px-8 py-4 gap-2"
              >
                Join the network
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
        <div className="z-20 absolute left-12 bottom-40 w-72">
          <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/40 border-white/10 border-0 border-solid p-4 gap-3">
            <CardHeader className="p-0 flex-row justify-between items-center gap-1">
              <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[3.2px]">
                Incoming job
              </span>
              <span className="size-2 animate-pulse rounded-full bg-[#fe9a00]" />
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-lg bg-neutral-800 flex justify-center items-center">
                  <Package className="size-4 text-neutral-50" />
                </div>
                <div>
                  <p className="font-medium text-sm leading-5">
                    Groceries · 2.1 km
                  </p>
                  <p className="text-[#a1a1a1] text-xs leading-4">
                    Matched in 0.8s
                  </p>
                </div>
              </div>
              <div className="flex pt-1 items-center gap-2">
                <Bike className="size-3.5 text-[#00bc7d]" />
                <span className="text-[#a1a1a1] text-xs leading-4">
                  Nearest courier: Maya · 4 min away
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="z-20 absolute right-12 bottom-40 w-72">
          <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/40 border-white/10 border-0 border-solid p-4 gap-3">
            <CardHeader className="p-0 flex-row justify-between items-center gap-1">
              <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[3.2px]">
                Route locked
              </span>
              <Route className="size-3.5 text-[#1447e6]" />
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-[#ff2056]" />
                <div className="bg-[linear-gradient(90deg,oklch(0.645_0.246_16.439),oklch(0.696_0.17_162.48))] flex-1 h-px" />
                <CircleCheck className="size-4 text-[#00bc7d]" />
              </div>
              <p className="text-[#a1a1a1] text-xs leading-4">
                ETA 11 min · optimized across 3 riders
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="left-1/2 -translate-x-1/2 z-20 text-[#a1a1a1] flex absolute bottom-10 flex-col items-center gap-2">
          <span className="uppercase text-[10px] tracking-[4.8px]">
            Scroll to mobilize
          </span>
          <ChevronDown className="size-5 animate-bounce" />
        </div>
      </section>
      <section className="relative px-12 py-24 w-full">
        <div className="[background-image:linear-gradient(oklch(1_0_0/.03)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.03)_1px,transparent_1px)] [background-size:80px_80px] absolute inset-0" />
        <div className="relative max-w-3xl mb-16">
          <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">
            01 — The community mobilizes
          </span>
          <h2 className="leading-tight font-semibold text-5xl leading-12 tracking-tight mt-4">
            Anything with wheels or legs
            <span className="text-[#a1a1a1]">, becomes the network.</span>
          </h2>
          <p className="leading-relaxed text-[#a1a1a1] text-lg leading-7 mt-6">
            Every delivery mode rendered in realtime 3D — swapping seamlessly
            as jobs flow in from all directions, matched instantly to the
            closest capable neighbor.
          </p>
        </div>
        <div className="relative grid grid-cols-6 gap-6">
          <Card className="col-span-2 relative group rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1550242499-b5171f56de56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHwzZCUyMHdpcmVmcmFtZSUyMGNhciUyMHJlbmRlciUyMGRhcmt8ZW58MXwwfHx8MTc4NDI3NjM0OXww&ixlib=rb-4.1.0&q=80&w=400" alt="Wireframe car" className="object-cover transition-transform duration-700 opacity-80 w-full h-72" />
            <div className="bg-[linear-gradient(180deg,transparent,oklch(0.205_0_0/.95))] absolute inset-0" />
            <div className="absolute left-0 bottom-0 p-6">
              <div className="flex mb-1 items-center gap-2">
                <Car className="size-5 text-[#1447e6]" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Car</span>
              </div>
              <p className="font-medium text-xl leading-7">Long-haul cargo runs</p>
            </div>
          </Card>
          <Card className="col-span-2 relative group rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1640957517313-74e5bf9a6b86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMGNvdXJpZXIlMjBvbiUyMGJpa2UlMjBjaXR5JTIwbmlnaHR8ZW58MXwwfHx8MTc4NDI3NjM0OHww&ixlib=rb-4.1.0&q=80&w=400" alt="Bike courier" className="object-cover transition-transform duration-700 opacity-80 w-full h-72" />
            <div className="bg-[linear-gradient(180deg,transparent,oklch(0.205_0_0/.95))] absolute inset-0" />
            <div className="absolute left-0 bottom-0 p-6">
              <div className="flex mb-1 items-center gap-2">
                <Bike className="size-5 text-[#00bc7d]" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Bike</span>
              </div>
              <p className="font-medium text-xl leading-7">Zero-emission city hops</p>
            </div>
          </Card>
          <Card className="col-span-2 relative group rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1782105253398-1292633d88df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwcmlkZXIlMjBuZW9uJTIwY2l0eXxlbnwxfDF8fHwxNzg0Mjc2MzQ4fDA&ixlib=rb-4.1.0&q=80&w=400" alt="Motorcycle rider" className="object-cover transition-transform duration-700 opacity-80 w-full h-72" />
            <div className="bg-[linear-gradient(180deg,transparent,oklch(0.205_0_0/.95))] absolute inset-0" />
            <div className="absolute left-0 bottom-0 p-6">
              <div className="flex mb-1 items-center gap-2">
                <Zap className="size-5 text-[#fe9a00]" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Moped</span>
              </div>
              <p className="font-medium text-xl leading-7">Fast rush-hour dashes</p>
            </div>
          </Card>
          <Card className="col-span-2 rounded-3xl bg-neutral-800 border-white/10 border-0 border-solid flex p-6 flex-col justify-between gap-3">
            <CardHeader className="p-0 gap-2">
              <Truck className="size-6 text-[#ad46ff]" />
              <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Truck</span>
            </CardHeader>
            <CardContent className="p-0 gap-1">
              <p className="leading-tight font-medium text-2xl leading-8">Bulk &amp; heavy freight</p>
              <p className="text-[#a1a1a1] text-sm leading-5">Pooled community loads, one clean route.</p>
            </CardContent>
          </Card>
          <Card className="col-span-2 rounded-3xl bg-neutral-800 border-white/10 border-0 border-solid flex p-6 flex-col justify-between gap-3">
            <CardHeader className="p-0 gap-2">
              <Truck className="size-6 text-[#ff2056]" />
              <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Tricycle</span>
            </CardHeader>
            <CardContent className="p-0 gap-1">
              <p className="leading-tight font-medium text-2xl leading-8">Tight-alley agility</p>
              <p className="text-[#a1a1a1] text-sm leading-5">Perfect for dense old-town cores.</p>
            </CardContent>
          </Card>
          <Card className="col-span-2 relative group rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 overflow-hidden">
            <img src="https://images.unsplash.com/photo-1613048286755-37d7800b04ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3ODc2NDd8MHwxfHNlYXJjaHwxfHxydW5uZXIlMjBtb3Rpb24lMjBuaWdodCUyMGNpdHl8ZW58MXwxfHx8MTc4NDI3NjM0OHww&ixlib=rb-4.1.0&q=80&w=400" alt="Runner courier" className="object-cover transition-transform duration-700 opacity-80 w-full h-56" />
            <div className="bg-[linear-gradient(180deg,transparent,oklch(0.205_0_0/.95))] absolute inset-0" />
            <div className="absolute left-0 bottom-0 p-6">
              <div className="flex mb-1 items-center gap-2">
                <Footprints className="size-5 text-[#00bc7d]" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Walker / Runner</span>
              </div>
              <p className="font-medium text-xl leading-7">Last-100-metre human touch</p>
            </div>
          </Card>
        </div>
      </section>
      <section className="relative px-12 py-24 w-full">
        <div className="bg-[radial-gradient(circle_at_70%_30%,oklch(0.488_0.243_264.376/.12),transparent_60%)] absolute inset-0" />
        <div className="relative grid grid-cols-2 items-center gap-16">
          <div>
            <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">
              02 — The network comes alive
            </span>
            <h2 className="leading-tight font-semibold text-5xl leading-12 tracking-tight mt-4">
              Deliveries pinging in from
              <br />
              all directions.
            </h2>
            <p className="leading-relaxed max-w-lg text-[#a1a1a1] text-lg leading-7 mt-6">
              Particle trails, glowing wireframes and abstract motion
              visualize a living dispatch network — every request matched
              instantly to the nearest capable person.
            </p>
            <div className="grid grid-cols-3 mt-10 gap-6">
              <div>
                <p className="font-semibold text-4xl leading-10">0.8s</p>
                <p className="text-[#a1a1a1] text-sm leading-5 mt-1">Avg match time</p>
              </div>
              <div>
                <p className="font-semibold text-[#00bc7d] text-4xl leading-10">98%</p>
                <p className="text-[#a1a1a1] text-sm leading-5 mt-1">On-time rate</p>
              </div>
              <div>
                <p className="font-semibold text-4xl leading-10">142</p>
                <p className="text-[#a1a1a1] text-sm leading-5 mt-1">Cities live</p>
              </div>
            </div>
            <Link to="/tracking" className="no-underline">
              <Button className="transition-all duration-700 rounded-full bg-neutral-200 text-neutral-900 mt-10 px-8 py-4 gap-2">
                Explore the map
                <ArrowUpRight className="size-4" />
              </Button>
            </Link>
          </div>
          <Card className="relative rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-0 gap-0 h-135 overflow-hidden">
            <img src="https://screens-image-components-public.s3.eu-north-1.amazonaws.com/city-navigation-map.png" alt="Live dispatch map" className="object-cover opacity-40 absolute inset-0 w-full h-full" />
            <div className="bg-[radial-gradient(circle_at_50%_50%,transparent,oklch(0.205_0_0/.9))] absolute inset-0" />
            <div className="[background-image:linear-gradient(oklch(1_0_0/.05)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.05)_1px,transparent_1px)] [background-size:48px_48px] absolute inset-0" />
            <div className="size-3 animate-ping shadow-[0_0_20px_4px_oklch(0.645_0.246_16.439/.6)] rounded-full bg-[#ff2056] absolute left-24 top-24" />
            <div className="size-3 animate-ping shadow-[0_0_20px_4px_oklch(0.696_0.17_162.48/.6)] rounded-full bg-[#00bc7d] absolute right-32 top-48" />
            <div className="size-3 animate-ping shadow-[0_0_20px_4px_oklch(0.488_0.243_264.376/.6)] rounded-full bg-[#1447e6] absolute left-48 bottom-32" />
            <div className="size-3 animate-ping shadow-[0_0_20px_4px_oklch(0.769_0.188_70.08/.6)] rounded-full bg-[#fe9a00] absolute right-24 bottom-24" />
            <div className="z-10 absolute left-6 top-6">
              <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/50 border-white/10 border-0 border-solid p-3 gap-2 w-56">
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
            <div className="z-10 absolute right-6 bottom-6">
              <Card className="backdrop-blur-xl rounded-2xl bg-neutral-900/50 border-white/10 border-0 border-solid p-3 gap-1 w-52">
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
      <section className="relative px-12 py-24 w-full">
        <div className="[background-image:linear-gradient(oklch(1_0_0/.03)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/.03)_1px,transparent_1px)] [background-size:80px_80px] absolute inset-0" />
        <div className="relative text-center mb-16">
          <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">03 — Delivery complete</span>
          <h2 className="font-semibold text-5xl leading-12 tracking-tight mt-4">From request to doorstep, in three moves.</h2>
        </div>
        <div className="relative grid grid-cols-3 gap-8">
          <Card className="rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-8 gap-4">
            <CardHeader className="p-0 gap-3">
              <div className="size-12 rounded-2xl bg-neutral-800 flex justify-center items-center">
                <Hand className="size-6 text-[#ff2056]" />
              </div>
              <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Step one</span>
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <p className="font-medium text-2xl leading-8">Someone needs something</p>
              <p className="leading-relaxed text-[#a1a1a1] text-sm leading-5">A tap creates a job. Livry reads location, size and urgency in an instant.</p>
            </CardContent>
          </Card>
          <Card className="rounded-3xl bg-neutral-900 border-white/10 border-0 border-solid p-8 gap-4">
            <CardHeader className="p-0 gap-3">
              <div className="size-12 rounded-2xl bg-neutral-800 flex justify-center items-center">
                <Users className="size-6 text-[#00bc7d]" />
              </div>
              <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[3.2px]">Step two</span>
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <p className="font-medium text-2xl leading-8">The community mobilizes</p>
              <p className="leading-relaxed text-[#a1a1a1] text-sm leading-5">Nearby neighbors — on wheels or on foot — are matched by proximity and mode.</p>
            </CardContent>
          </Card>
          <Card className="border-transparent rounded-3xl bg-neutral-200 text-neutral-900 p-8 gap-4">
            <CardHeader className="p-0 gap-3">
              <div className="size-12 rounded-2xl bg-neutral-900/10 flex justify-center items-center">
                <PackageCheck className="size-6" />
              </div>
              <span className="uppercase opacity-70 text-xs leading-4 tracking-[3.2px]">Step three</span>
            </CardHeader>
            <CardContent className="p-0 gap-2">
              <p className="font-medium text-2xl leading-8">Delivery complete</p>
              <p className="leading-relaxed opacity-70 text-sm leading-5">Real-time tracking, a friendly handoff, and a stronger city with every drop.</p>
            </CardContent>
          </Card>
        </div>
      </section>
      <section className="relative px-12 py-32 w-full">
        <div className="bg-[radial-gradient(ellipse_at_center,oklch(0.696_0.17_162.48/.12),transparent_70%)] absolute inset-0" />
        <div className="relative max-w-4xl text-center mx-auto">
          <h2 className="font-semibold text-6xl leading-[63px] tracking-tight">
            Your neighbor. Your bike.
            <br />
            <span className="text-[#a1a1a1]">Your city, delivering.</span>
          </h2>
          <p className="max-w-xl leading-relaxed text-[#a1a1a1] text-lg leading-7 mx-auto mt-8">
            Join a living network built on community, speed and access.
            Deliver on your terms — with anything you've got.
          </p>
          <div className="flex mt-12 justify-center items-center gap-4">
            <Link to="/signup" className="no-underline">
              <Button className="transition-all duration-700 rounded-full bg-neutral-200 text-neutral-900 text-base leading-6 px-10 py-4 gap-2">
                <Zap className="size-4" />
                Become a courier
              </Button>
            </Link>
            <Link to="/request" className="no-underline">
              <Button
                variant="outline"
                className="backdrop-blur-md transition-all duration-700 rounded-full bg-neutral-900/30 text-base leading-6 border-white/10 border-0 border-solid px-10 py-4"
              >
                Request a delivery
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <footer className="border-white/10 border-t-1 border-r-0 border-b-0 border-l-0 border-solid p-12 w-full">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg bg-neutral-200 flex justify-center items-center">
              <Zap className="size-4 text-neutral-900" />
            </div>
            <span className="font-semibold text-lg leading-7">Livry</span>
          </div>
          <div className="text-[#a1a1a1] text-sm leading-5 flex items-center gap-8">
            <Link to="/request" className="transition-colors duration-500 hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Platform</Link>
            <Link to="/dashboard" className="transition-colors duration-500 hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Couriers</Link>
            <Link to="/tracking" className="transition-colors duration-500 hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Cities</Link>
            <Link to="/signup" className="transition-colors duration-500 hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Careers</Link>
            <Link to="/login" className="transition-colors duration-500 hover:text-neutral-50 no-underline text-[#a1a1a1] text-sm leading-5">Contact</Link>
          </div>
          <p className="text-[#a1a1a1] text-xs leading-4">© 2026 Livry Network · Anything, delivered.</p>
        </div>
      </footer>
    </div>
  );
}
