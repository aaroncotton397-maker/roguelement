import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1553481187-be93c21490a9?w=1920&q=80"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/80" />
      </div>

      <motion.div 
        className="max-w-4xl mx-auto relative z-10 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">Join The Fight</span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-4 mb-6">
          Ready to Earn Your Place?
        </h2>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-10">
          We're always looking for dedicated operators who value teamwork, communication, 
          and tactical excellence. Begin your journey today.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={createPageUrl("Apply")}>
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-10 py-6 text-lg group">
              Submit Application
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to={createPageUrl("About")}>
            <Button size="lg" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800 px-10 py-6 text-lg">
              Learn More
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}