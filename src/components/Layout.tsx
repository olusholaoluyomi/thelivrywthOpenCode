import { Outlet, Link, useLocation } from "react-router-dom";
import { Send, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import MobileMenu from "@/components/MobileMenu";

export default function Layout() {
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Request Delivery", path: "/request" },
    { label: "Live Tracking", path: "/tracking" },
    { label: "Dashboard", path: "/dashboard" },
    { label: "Bidding", path: "/bidding" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50">
      <header className="backdrop-blur-xl sticky z-50 bg-neutral-950/60 border-white/10 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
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
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm leading-5 transition-colors duration-500 no-underline ${
                  location.pathname === item.path
                    ? "text-neutral-50 border-neutral-200 border-t-0 border-r-0 border-b-2 border-l-0 border-solid pb-1"
                    : "text-[#a1a1a1] hover:text-neutral-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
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
          <MobileMenu navItems={navItems} />
        </div>
      </header>
      <Outlet />
    </div>
  );
}
