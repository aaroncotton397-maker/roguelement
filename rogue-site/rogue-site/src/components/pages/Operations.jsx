import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, AlertTriangle, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";

const difficultyColors = {
  green: "bg-green-500/20 text-green-400 border-green-500/30",
  amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  red: "bg-red-500/20 text-red-400 border-red-500/30"
};

const statusColors = {
  upcoming: "bg-blue-500/20 text-blue-400",
  in_progress: "bg-green-500/20 text-green-400",
  completed: "bg-zinc-500/20 text-zinc-400",
  cancelled: "bg-red-500/20 text-red-400"
};

export default function Operations() {
  const [filter, setFilter] = useState("upcoming");
  const [search, setSearch] = useState("");

  const { data: operations = [], isLoading } = useQuery({
    queryKey: ['operations'],
    queryFn: () => base44.entities.Operation.list('-date'),
  });

  const filteredOps = operations.filter(op => {
    const matchesFilter = filter === "all" || op.status === filter;
    const matchesSearch = op.name?.toLowerCase().includes(search.toLowerCase()) ||
                          op.map?.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?w=1920&q=80"
            alt="Operations"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/80 to-zinc-950" />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">Mission Board</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-4">Operations</h1>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
              Browse upcoming, ongoing, and past operations. Sign up and prepare for deployment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 pb-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <Tabs value={filter} onValueChange={setFilter}>
              <TabsList className="bg-zinc-800">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="in_progress">In Progress</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
              </TabsList>
            </Tabs>
            
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search operations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Operations Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="bg-zinc-900 rounded-lg overflow-hidden">
                  <Skeleton className="h-48 w-full" />
                  <div className="p-6 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredOps.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-10 h-10 text-zinc-600" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No Operations Found</h3>
              <p className="text-zinc-500">Try adjusting your filters or check back later.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOps.map((op, index) => (
                <motion.div
                  key={op.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-amber-500/30 transition-all"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={op.image_url || "https://images.unsplash.com/photo-1569240651738-2c9b25872a91?w=600&q=80"}
                      alt={op.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                    
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className={`${statusColors[op.status || 'upcoming']}`}>
                        {op.status?.replace('_', ' ').toUpperCase() || 'UPCOMING'}
                      </Badge>
                    </div>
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

                    <Link to={createPageUrl("OperationDetail") + `?id=${op.id}`}>
                      <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white">
                        View Briefing
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}