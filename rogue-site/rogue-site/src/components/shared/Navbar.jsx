import React, { useState } from 'react';
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Shield, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", page: "Home" },
  { name: "Operations", page: "Operations" },
  { name: "Roster", page: "Roster" },
  { name: "Media", page: "Media" },
  { name: "About", page: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (page) => {
    const path = createPageUrl(page);
    return location.pathname === path || location.pathname === path + '/';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to={createPageUrl("Home")} className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-amber-500" />
            <div className="font-bold text-white text-lg tracking-tight">
              TF <span className="text-amber-500">PHANTOM</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.page}
                to={createPageUrl(link.page)}
                className={`px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                  isActive(link.page) 
                    ? "text-amber-500 bg-amber-500/10" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link to={createPageUrl("Apply")}>
              <Button className="bg-amber-500 hover:bg-amber-600 text-black font-semibold">
                Enlist
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-white">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-zinc-950 border-zinc-800 w-80">
              <div className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.page}
                    to={createPageUrl(link.page)}
                    onClick={() => setOpen(false)}
                    className={`text-lg font-medium ${
                      isActive(link.page) ? "text-amber-500" : "text-zinc-400"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link to={createPageUrl("Apply")} onClick={() => setOpen(false)}>
                  <Button className="bg-amber-500 hover:bg-amber-600 text-black font-semibold w-full mt-4">
                    Enlist Now
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}