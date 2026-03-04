import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Users, Search, Shield, Award, Target } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

const unitColors = {
  Alpha: "border-red-500/50 bg-red-500/10",
  Bravo: "border-blue-500/50 bg-blue-500/10",
  Charlie: "border-green-500/50 bg-green-500/10",
  Delta: "border-purple-500/50 bg-purple-500/10",
  Command: "border-amber-500/50 bg-amber-500/10"
};

const rankBadgeColors = {
  "Recruit": "bg-zinc-700 text-zinc-300",
  "Private": "bg-zinc-600 text-zinc-200",
  "Corporal": "bg-green-500/20 text-green-400",
  "Sergeant": "bg-blue-500/20 text-blue-400",
  "Staff Sergeant": "bg-purple-500/20 text-purple-400",
  "Lieutenant": "bg-amber-500/20 text-amber-400",
  "Captain": "bg-orange-500/20 text-orange-400",
  "Major": "bg-red-500/20 text-red-400",
  "Commander": "bg-yellow-500/20 text-yellow-400"
};

export default function Roster() {
  const [unit, setUnit] = useState("all");
  const [search, setSearch] = useState("");

  const { data: members = [], isLoading } = useQuery({
    queryKey: ['members'],
    queryFn: () => base44.entities.Member.filter({ status: 'active' }),
  });

  const filteredMembers = members.filter(member => {
    const matchesUnit = unit === "all" || member.unit === unit;
    const matchesSearch = member.callsign?.toLowerCase().includes(search.toLowerCase()) ||
                          member.role?.toLowerCase().includes(search.toLowerCase());
    return matchesUnit && matchesSearch;
  });

  const unitCounts = members.reduce((acc, m) => {
    acc[m.unit] = (acc[m.unit] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1920&q=80"
            alt="Roster"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/80 to-zinc-950" />
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">Personnel</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-4">Unit Roster</h1>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
              Meet the operators of Task Force Phantom. Our strength lies in our people.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Unit Stats */}
      <section className="px-6 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {["Alpha", "Bravo", "Charlie", "Delta", "Command"].map((unitName) => (
              <motion.div
                key={unitName}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border ${unitColors[unitName]} text-center`}
              >
                <p className="text-white font-semibold">{unitName}</p>
                <p className="text-2xl font-bold text-white mt-1">{unitCounts[unitName] || 0}</p>
                <p className="text-xs text-zinc-400">operators</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 pb-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <Tabs value={unit} onValueChange={setUnit}>
              <TabsList className="bg-zinc-800">
                <TabsTrigger value="all">All Units</TabsTrigger>
                <TabsTrigger value="Alpha">Alpha</TabsTrigger>
                <TabsTrigger value="Bravo">Bravo</TabsTrigger>
                <TabsTrigger value="Charlie">Charlie</TabsTrigger>
                <TabsTrigger value="Delta">Delta</TabsTrigger>
                <TabsTrigger value="Command">Command</TabsTrigger>
              </TabsList>
            </Tabs>
            
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search by callsign or role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Members Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="bg-zinc-900 rounded-xl p-6">
                  <Skeleton className="w-20 h-20 rounded-full mx-auto mb-4" />
                  <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
                  <Skeleton className="h-4 w-1/2 mx-auto" />
                </div>
              ))}
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-zinc-600" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No Members Found</h3>
              <p className="text-zinc-500">Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className={`group bg-zinc-900 border rounded-xl p-6 hover:border-amber-500/30 transition-all text-center ${unitColors[member.unit] || 'border-zinc-800'}`}
                >
                  <Avatar className="w-20 h-20 mx-auto mb-4 ring-2 ring-zinc-700 group-hover:ring-amber-500/50 transition-all">
                    <AvatarImage src={member.avatar_url} />
                    <AvatarFallback className="bg-amber-500/20 text-amber-500 text-2xl font-bold">
                      {member.callsign?.[0]?.toUpperCase() || '?'}
                    </AvatarFallback>
                  </Avatar>
                  
                  <h3 className="text-lg font-bold text-white mb-1">{member.callsign}</h3>
                  
                  <div className="flex flex-wrap justify-center gap-2 mb-3">
                    <Badge className={rankBadgeColors[member.rank] || "bg-zinc-700"}>
                      {member.rank || 'Recruit'}
                    </Badge>
                    <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                      {member.unit || 'Unassigned'}
                    </Badge>
                  </div>
                  
                  <p className="text-sm text-amber-500 flex items-center justify-center gap-1">
                    <Target className="w-3 h-3" />
                    {member.role || 'Rifleman'}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-zinc-800">
                    <div className="flex items-center justify-center gap-1 text-xs text-zinc-500">
                      <Award className="w-3 h-3" />
                      {member.operations_count || 0} operations
                    </div>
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