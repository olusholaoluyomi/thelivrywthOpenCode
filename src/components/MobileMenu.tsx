import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Send, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MobileMenuProps {
  navItems: { label: string; path: string }[];
}

export default function MobileMenu({ navItems }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="size-10 flex items-center justify-center rounded-full bg-white/5 text-neutral-50 border-white/10 border cursor-pointer"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && (
        <div className="fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-xl flex flex-col p-6">
          <div className="flex justify-between items-center mb-8">
            <Link to="/" className="flex items-center gap-3 no-underline" onClick={() => setOpen(false)}>
              <div className="size-9 rounded-lg bg-neutral-200 flex justify-center items-center">
                <Zap className="size-5 text-neutral-900" />
              </div>
              <span className="font-semibold text-2xl text-neutral-50">Livry</span>
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="size-10 flex items-center justify-center rounded-full bg-white/5 text-neutral-50 border-white/10 border cursor-pointer"
            >
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`text-lg px-4 py-3 rounded-xl no-underline transition-colors ${
                  location.pathname === item.path
                    ? "bg-neutral-200 text-neutral-900 font-semibold"
                    : "text-[#a1a1a1] hover:text-neutral-50 hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Link to="/login" onClick={() => setOpen(false)} className="no-underline">
              <Button variant="outline" className="w-full rounded-full bg-neutral-900/30 text-neutral-50 border-white/10 border h-12 text-base cursor-pointer">
                Log in
              </Button>
            </Link>
            <Link to="/signup" onClick={() => setOpen(false)} className="no-underline">
              <Button className="w-full rounded-full bg-neutral-200 text-neutral-900 h-12 text-base gap-2 cursor-pointer">
                <Send className="size-4" />
                Start delivering
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
