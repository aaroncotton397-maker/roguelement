import React from 'react';
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-amber-500" />
              <div className="font-bold text-white text-lg">
                Task Force <span className="text-amber-500">Phantom</span>
              </div>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-md">
              Elite tactical simulation community. Dedicated to authentic military operations, 
              teamwork, and creating unforgettable gaming experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["Operations", "Roster", "Media", "About"].map((page) => (
                <Link
                  key={page}
                  to={createPageUrl(page)}
                  className="block text-zinc-500 hover:text-amber-500 text-sm transition-colors"
                >
                  {page}
                </Link>
              ))}
            </div>
          </div>

          {/* Join Us */}
          <div>
            <h4 className="text-white font-semibold mb-4">Join Us</h4>
            <div className="space-y-2">
              <Link
                to={createPageUrl("Apply")}
                className="block text-zinc-500 hover:text-amber-500 text-sm transition-colors"
              >
                Submit Application
              </Link>
              <a
                href="#"
                className="block text-zinc-500 hover:text-amber-500 text-sm transition-colors"
              >
                Discord Server
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-sm">
            © {new Date().getFullYear()} Task Force Phantom. All rights reserved.
          </p>
          <p className="text-zinc-700 text-xs">
            This is a gaming community, not affiliated with any real military organization.
          </p>
        </div>
      </div>
    </footer>
  );
}