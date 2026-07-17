import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Apple, MapPinned, Send, Sparkles, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import MobileMenu from "@/components/MobileMenu";

export default function Signup() {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState<"deliver" | "request">("deliver");

  return (
    <div className="bg-neutral-950 text-neutral-50 w-full min-h-screen overflow-visible">
      <div className="relative min-h-screen bg-neutral-950 text-neutral-50">
        <div className="pointer-events-none bg-green-500/12 absolute inset-0" />
        <div className="pointer-events-none opacity-35 bg-white/5 absolute inset-0" />
        <div className="pointer-events-none bg-black/18 absolute inset-0" />
        <header className="relative z-20 backdrop-blur-xl bg-neutral-950/70 border-white/60 border-t-0 border-r-0 border-b-1 border-l-0 border-solid flex px-4 md:px-8 py-4 justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="size-8 shadow-[0_0_24px_rgba(255,255,255,0.12)] rounded-lg bg-neutral-200 text-neutral-900 flex justify-center items-center">
              <Sparkles className="size-4" />
            </div>
            <div className="leading-none flex flex-col">
              <span className="font-semibold text-sm leading-5 tracking-tight">Livry</span>
              <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[5.6px]">Community Network</span>
            </div>
          </div>
          <nav className="hidden md:flex text-[#a1a1a1] text-sm leading-5 items-center gap-8">
            <Link to="/" className="relative text-neutral-50 hover:text-white no-underline">Platform</Link>
            <Link to="/request" className="hover:text-neutral-50 no-underline">Modes</Link>
            <Link to="/dashboard" className="hover:text-neutral-50 no-underline">Network</Link>
            <Link to="/tracking" className="hover:text-neutral-50 no-underline">Story</Link>
            <Link to="/bidding" className="hover:text-neutral-50 no-underline">Cities</Link>
          </nav>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/login" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Log in</Link>
<Link to="/dashboard" className="no-underline"><Button className="shadow-[0_0_30px_rgba(255,255,255,0.12)] rounded-full bg-neutral-200 text-neutral-900 px-5 py-2">
              <Send className="size-4 mr-2" />
              Start delivering
            </Button></Link>
          </div>
          <MobileMenu navItems={[{ label: "Home", path: "/" }, { label: "Request Delivery", path: "/request" }, { label: "Live Tracking", path: "/tracking" }, { label: "Dashboard", path: "/dashboard" }]} />
        </header>
        <main className="relative z-10">
          <section className="relative px-4 md:px-8 pt-12 md:pt-20 pb-16 md:pb-24">
            <div className="max-w-7xl text-center flex mx-auto flex-col items-center">
              <div className="inline-flex backdrop-blur-md uppercase rounded-full bg-neutral-900/70 text-[#a1a1a1] text-[11px] tracking-[5.6px] border-white/70 border-1 border-solid mb-6 px-4 py-2 items-center gap-2">
                <span className="size-1.5 shadow-[0_0_12px_rgba(74,222,128,0.8)] rounded-full bg-emerald-400" />
                Live dispatch · 12,483 couriers active
              </div>
              <h1 className="max-w-4xl font-semibold text-neutral-50 text-3xl sm:text-4xl md:text-6xl leading-tight md:leading-15 tracking-tight">
                <span className="block">Join the network</span>
                <span className="block text-[#a1a1a1] mt-2">Become a courier or request a delivery in seconds</span>
              </h1>
              <p className="max-w-2xl text-[#a1a1a1] text-base leading-7 mt-6">
                A community-powered platform where every wheel and every step can move what people need.
              </p>
            </div>
            <div className="grid max-w-5xl grid-cols-1 mx-auto mt-12 gap-8">
              <div className="relative backdrop-blur-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_24px_80px_rgba(0,0,0,0.45)] rounded-3xl bg-neutral-900/70 border-white/70 border-1 border-solid p-5 md:p-8 overflow-hidden">
                <div className="pointer-events-none bg-white/8 absolute inset-0" />
                <div className="relative flex justify-between items-center gap-4">
                  <div>
                    <p className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Create account</p>
                    <h2 className="font-semibold text-3xl leading-9 tracking-tight mt-3">Join the network</h2>
                    <p className="max-w-md text-[#a1a1a1] text-sm leading-6 mt-3">Become a courier or request a delivery in seconds.</p>
                  </div>
                  <div className="uppercase rounded-full bg-neutral-950/60 text-[#a1a1a1] text-[11px] tracking-[4.8px] border-white/70 border-1 border-solid px-3 py-1">Secure sign up</div>
                </div>
                <div className="grid grid-cols-2 rounded-full bg-neutral-950/50 border-white/70 border-1 border-solid mt-8 p-1">
<button type="button" onClick={() => setAccountType("deliver")} className={`font-medium rounded-full text-sm leading-5 px-4 py-3 ${accountType === "deliver" ? "shadow-[0_0_24px_rgba(255,255,255,0.12)] bg-neutral-200 text-neutral-900" : "text-[#a1a1a1]"}`}>I want to deliver</button>
                  <button type="button" onClick={() => setAccountType("request")} className={`rounded-full text-sm leading-5 px-4 py-3 ${accountType === "request" ? "shadow-[0_0_24px_rgba(255,255,255,0.12)] bg-neutral-200 text-neutral-900" : "text-[#a1a1a1]"}`}>I need a delivery</button>
                </div>
                <div className="grid mt-8 gap-4">
                  <div className="grid gap-2">
                    <label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Full name</label>
                    <Input className="rounded-2xl bg-neutral-950/60 text-neutral-50 border-white/70 border-0 border-solid px-4 h-12" placeholder="Alex Morgan" />
                  </div>
                  <div className="grid gap-2">
                    <label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Email</label>
                    <Input className="rounded-2xl bg-neutral-950/60 text-neutral-50 border-white/70 border-0 border-solid px-4 h-12" placeholder="alex@livry.network" />
                  </div>
                  <div className="grid gap-2">
                    <label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Phone number</label>
                    <Input className="rounded-2xl bg-neutral-950/60 text-neutral-50 border-white/70 border-0 border-solid px-4 h-12" placeholder="(555) 123-4567" />
                  </div>
                  <div className="grid gap-2">
                    <label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Password</label>
                    <Input type="password" className="rounded-2xl bg-neutral-950/60 text-neutral-50 border-white/70 border-0 border-solid px-4 h-12" placeholder="Create a secure password" />
                  </div>
                </div>
                <div className="rounded-2xl bg-neutral-950/40 border-white/70 border-1 border-solid flex mt-6 p-4 items-start gap-3">
                  <Checkbox className="border-white/10 border-0 border-solid mt-0.5" />
                  <p className="text-[#a1a1a1] text-sm leading-6">
                    I agree to the
                    <span className="decoration-primary/70 underline-offset-4 underline text-neutral-50">Terms</span>
                    &amp;
                    <span className="decoration-primary/70 underline-offset-4 underline text-neutral-50">Community Guidelines</span>.
                  </p>
                </div>
                <Button onClick={() => navigate(accountType === "deliver" ? "/dashboard" : "/request")} className="shadow-[0_0_30px_rgba(255,255,255,0.14)] rounded-full bg-neutral-200 text-neutral-900 mt-6 w-full h-12 cursor-pointer">Create account</Button>
                <div className="flex mt-8 items-center gap-4">
                  <div className="bg-white/70 flex-1 h-px" />
                  <span className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">Or continue with</span>
                  <div className="bg-white/70 flex-1 h-px" />
                </div>
                <div className="grid grid-cols-2 mt-6 gap-4">
                  <Button variant="outline" onClick={() => alert("Google sign-in coming soon")} className="rounded-2xl bg-neutral-950/50 text-neutral-50 border-white/70 border-0 border-solid h-12 cursor-pointer">
                    <span className="size-4 mr-2 inline-flex items-center justify-center font-bold text-sm">G</span>
                    Google
                  </Button>
                  <Button variant="outline" onClick={() => alert("Apple sign-in coming soon")} className="rounded-2xl bg-neutral-950/50 text-neutral-50 border-white/70 border-0 border-solid h-12 cursor-pointer">
                    <Apple className="size-4 mr-2" />
                    Apple
                  </Button>
                </div>
                <p className="text-[#a1a1a1] text-sm leading-5 mt-8">
                  Already part of the network?
                  <Link to="/login" className="decoration-primary/70 underline-offset-4 underline text-neutral-200 hover:text-white no-underline">Log in</Link>
                </p>
              </div>
              <div className="relative backdrop-blur-2xl rounded-3xl bg-neutral-900/60 border-white/70 border-1 border-solid p-8 overflow-hidden">
                <div className="bg-green-500/12 absolute inset-0" />
                <div className="relative min-h-[520px] flex flex-col justify-between h-full">
                  <div className="backdrop-blur-md rounded-2xl bg-neutral-950/45 border-white/70 border-1 border-solid p-4">
                    <div className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px] flex justify-between items-center">
                      <span>Network preview</span>
                      <span className="text-emerald-400">Live</span>
                    </div>
                    <div className="grid grid-cols-3 mt-4 gap-3">
                      <div className="rounded-2xl bg-neutral-900/70 border-white/70 border-1 border-solid p-3">
                        <MapPinned className="size-5 text-neutral-200" />
                        <p className="font-medium text-sm leading-5 mt-3">Nearby couriers</p>
                        <p className="text-[#a1a1a1] text-xs leading-4 mt-1">Matched by proximity</p>
                      </div>
                      <div className="rounded-2xl bg-neutral-900/70 border-white/70 border-1 border-solid p-3">
                        <Waves className="size-5 text-cyan-400" />
                        <p className="font-medium text-sm leading-5 mt-3">Route glow</p>
                        <p className="text-[#a1a1a1] text-xs leading-4 mt-1">Real-time dispatch lines</p>
                      </div>
                      <div className="rounded-2xl bg-neutral-900/70 border-white/70 border-1 border-solid p-3">
                        <Sparkles className="size-5 text-emerald-400" />
                        <p className="font-medium text-sm leading-5 mt-3">Instant match</p>
                        <p className="text-[#a1a1a1] text-xs leading-4 mt-1">Community powered</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)] rounded-3xl bg-white/8 border-white/70 border-1 border-solid mt-8 p-6 flex-1 overflow-hidden">
                    <div className="opacity-40 bg-white/6 absolute inset-0" />
                    <div className="bg-green-500/18 absolute inset-0" />
                    <div className="relative flex justify-between items-end h-full">
                      <div className="max-w-xs backdrop-blur-md rounded-2xl bg-neutral-950/55 border-white/70 border-1 border-solid p-4">
                        <p className="uppercase text-[#a1a1a1] text-[11px] tracking-[5.6px]">City street atmosphere</p>
                        <p className="text-neutral-50 text-sm leading-5 mt-2">
                          Blurred 3D motion, glowing grid, and dispatch energy surrounding the sign-up flow.
                        </p>
                      </div>
                      <div className="shadow-[0_0_24px_rgba(16,185,129,0.18)] rounded-full bg-emerald-400/10 text-emerald-300 text-xs leading-4 border-emerald-400/40 border-1 border-solid px-4 py-2">
                        Courier ready
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
