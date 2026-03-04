import React from 'react';
import { Calendar, MapPin, Users, ChevronRight, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { motion } from "framer-motion";

const difficultyColors = {
  green: "bg-green-500/20 text-green-400 border-green-500/30",
  amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  red: "bg-red-500/20 text-red-400 border-red-500/30"
};

export default function UpcomingOps({ operations }) {
  if (!operations || operations.length === 0) {
    return (
      <section className="py-24 px-6 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">Operations</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">No Operations Scheduled</h2>
          <p className="text-zinc-400">Check back soon for upcoming missions.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 bg-zinc-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">Briefing Room</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">Upcoming Operations</h2>
          </div>
          <Link to={createPageUrl("Operations")}>
            <Button variant="ghost" className="text-amber-500 hover:text-amber-400 mt-4 md:mt-0">
              View All Operations <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {operations.slice(0, 3).map((op, index) => (
            <motion.div
              key={op.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-amber-500/30 transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={op.image_url || "https://images.unsplash.com/photo-1569240651738-2c9b25872a91?w=600&q=80"}
                  alt={op.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                <Badge className={`absolute top-4 right-4 ${difficultyColors[op.difficulty || 'amber']} border`}>
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  {op.difficulty?.toUpperCase() || 'AMBER'}
                </Badge>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-500 transition-colors">
                  {op.name}
                </h3>
                
                <div className="space-y-2 text-sm text-zinc-400 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-amber-500" />
                    {op.date ? format(new Date(op.date), "EEE, MMM d 'at' HH:mm") : 'TBD'}
                  </div>
                  {op.map && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-amber-500" />
                      {op.map}
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-500" />
                    {op.participants?.length || 0} / {op.max_participants || 32} slots
                  </div>
                </div>

                <p className="text-zinc-500 text-sm line-clamp-2 mb-4">
                  {op.description || 'Mission details classified until briefing.'}
                </p>

                <Link to={createPageUrl("OperationDetail") + `?id=${op.id}`}>
                  <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white">
                    View Briefing
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}