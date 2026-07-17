import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Apple, Lock, LogIn, Mail, Send, Sparkles, SquareStack } from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileMenu from "@/components/MobileMenu";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-neutral-950 text-neutral-50 w-full min-h-screen overflow-visible">
      <div className="relative min-h-screen bg-neutral-950 text-neutral-50">
        <div className="pointer-events-none bg-cyan-400/12 absolute inset-0" />
        <div className="pointer-events-none opacity-20 bg-white/5 absolute inset-0" />
        <div className="pointer-events-none bg-black/20 absolute inset-0" />
        <div className="opacity-35 absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2400&q=80"
            alt="Blurred futuristic city street backdrop"
            className="object-cover blur-[10px] scale-110 w-full h-full"
          />
        </div>
        <header className="relative z-10 px-8 pt-6">
          <div className="max-w-[1840px] backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_80px_rgba(0,0,0,0.45)] rounded-full bg-neutral-900/70 border-white/70 border-1 border-solid flex mx-auto px-5 justify-between items-center h-14">
            <div className="flex items-center gap-3">
              <div className="size-8 shadow-[0_0_24px_rgba(255,255,255,0.12)] rounded-lg bg-neutral-200 text-neutral-900 border-white/10 border-1 border-solid flex justify-center items-center">
                <Sparkles className="size-4" />
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-neutral-50 text-sm leading-5 tracking-tight">Livry</span>
                <span className="uppercase text-[#a1a1a1] text-[10px] tracking-[7.2px]">Community Network</span>
              </div>
            </div>
            <nav className="hidden md:flex text-[#a1a1a1] text-sm leading-5 items-center gap-8">
              <Link to="/" className="font-semibold text-neutral-50 hover:text-white no-underline">Platform</Link>
              <Link to="/request" className="transition-colors hover:text-neutral-50 no-underline">Modes</Link>
              <Link to="/dashboard" className="transition-colors hover:text-neutral-50 no-underline">Network</Link>
              <Link to="/tracking" className="transition-colors hover:text-neutral-50 no-underline">Story</Link>
              <Link to="/bidding" className="transition-colors hover:text-neutral-50 no-underline">Cities</Link>
            </nav>
            <div className="hidden md:flex items-center gap-4">
              <Link to="/login" className="transition-colors text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Log in</Link>
              <Link to="/signup" className="no-underline"><Button className="font-semibold shadow-[0_0_28px_rgba(255,255,255,0.14)] rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-5 h-9">
                <Send className="size-4 mr-2" />
                Start delivering
              </Button></Link>
            </div>
            <MobileMenu navItems={[{ label: "Home", path: "/" }, { label: "Request Delivery", path: "/request" }, { label: "Live Tracking", path: "/tracking" }, { label: "Dashboard", path: "/dashboard" }]} />
          </div>
        </header>
        <main className="relative z-10 min-h-[calc(100vh-5rem)] flex px-4 md:px-8 py-10 justify-center items-center">
          <div className="max-w-[620px] w-full backdrop-blur-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_120px_rgba(0,0,0,0.55)] rounded-3xl bg-neutral-900/70 border-white/10 border-1 border-solid p-5 md:p-8">
            <div className="flex mb-8 justify-center items-center">
              <div className="size-12 md:size-14 shadow-[0_0_40px_rgba(34,211,238,0.12)] rounded-2xl bg-neutral-950/60 border-white/10 border-1 border-solid flex justify-center items-center">
                <SquareStack className="size-7 text-neutral-200" />
              </div>
            </div>
            <div className="space-y-3 text-center">
              <p className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[8px]">Secure access</p>
              <h1 className="font-semibold text-neutral-50 text-2xl md:text-4xl leading-8 md:leading-10 tracking-tight">Welcome back to the network</h1>
              <p className="max-w-[460px] text-[#a1a1a1] text-sm leading-6 mx-auto">
                Sign in to manage deliveries, track routes, and stay connected to your community-powered dispatch network.
              </p>
            </div>
            <div className="space-y-4 mt-8">
              <div className="space-y-2">
                <label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Email</label>
                <div className="shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] rounded-2xl bg-neutral-950/40 border-white/10 border-1 border-solid flex px-4 items-center h-14">
                  <Mail className="size-4 text-[#a1a1a1] mr-3" />
                  <input className="bg-transparent outline-none text-neutral-50 text-sm leading-5 w-full h-full" placeholder="name@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Password</label>
                <div className="shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] rounded-2xl bg-neutral-950/40 border-white/10 border-1 border-solid flex px-4 items-center h-14">
                  <Lock className="size-4 text-[#a1a1a1] mr-3" />
                  <input type={showPassword ? "text" : "password"} className="bg-transparent outline-none text-neutral-50 text-sm leading-5 w-full h-full" placeholder="Enter your password" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="transition-colors font-medium text-[#a1a1a1] text-xs leading-4 ml-3 hover:text-neutral-50">{showPassword ? "Hide" : "Show"}</button>
                </div>
              </div>
              <div className="flex pt-1 justify-between items-center">
                <label className="text-[#a1a1a1] text-sm leading-5 flex items-center gap-2">
                  <input type="checkbox" className="size-4 bg-transparent accent-primary rounded-sm border-white/20 border-0 border-solid" />
                  Remember me
                </label>
                <span className="transition-colors font-medium text-neutral-200 text-sm leading-5 cursor-pointer hover:text-white" onClick={() => alert("Password reset link sent!")}>Forgot password?</span>
              </div>
              <Button onClick={() => navigate("/dashboard")} className="font-semibold shadow-[0_0_36px_rgba(255,255,255,0.16)] rounded-2xl bg-neutral-200 text-neutral-900 text-base leading-6 mt-2 w-full h-14 cursor-pointer">
                <LogIn className="size-4 mr-2" />
                Log in
              </Button>
              <div className="flex py-2 items-center gap-4">
                <div className="bg-white/10 flex-1 h-px" />
                <span className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[6.4px]">or continue with</span>
                <div className="bg-white/10 flex-1 h-px" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" onClick={() => alert("Google sign-in coming soon")} className="rounded-2xl bg-neutral-950/30 text-neutral-50 text-sm leading-5 border-white/10 border-0 border-solid h-12 cursor-pointer">
                  <span className="size-4 mr-2 inline-flex items-center justify-center font-bold text-sm">G</span>
                  Google
                </Button>
                <Button variant="outline" onClick={() => alert("Apple sign-in coming soon")} className="rounded-2xl bg-neutral-950/30 text-neutral-50 text-sm leading-5 border-white/10 border-0 border-solid h-12 cursor-pointer">
                  <Apple className="size-4 mr-2" />
                  Apple
                </Button>
              </div>
            </div>
            <div className="text-center text-[#a1a1a1] text-sm leading-5 mt-8">
              New to Livry?
              <Link to="/signup" className="transition-colors font-semibold text-neutral-200 hover:text-white no-underline">Join the network</Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
