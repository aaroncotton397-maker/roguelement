import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Image, Video, Star, Search, Heart, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function Media() {
  const [type, setType] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedMedia, setSelectedMedia] = useState(null);

  const { data: media = [], isLoading } = useQuery({
    queryKey: ['media'],
    queryFn: () => base44.entities.MediaPost.list('-created_date'),
  });

  const filteredMedia = media.filter(item => {
    const matchesType = type === "all" || item.type === type;
    const matchesSearch = item.title?.toLowerCase().includes(search.toLowerCase()) ||
                          item.operation_name?.toLowerCase().includes(search.toLowerCase()) ||
                          item.author_callsign?.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  const featuredMedia = media.filter(m => m.featured);

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1920&q=80"
            alt="Media"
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
            <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">Gallery</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-4">Media Archive</h1>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
              Screenshots, videos, and highlights from our operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      {featuredMedia.length > 0 && (
        <section className="px-6 pb-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" />
              Featured
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredMedia.slice(0, 2).map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setSelectedMedia(item)}
                  className="group relative aspect-video rounded-xl overflow-hidden cursor-pointer"
                >
                  <img 
                    src={item.thumbnail_url || item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 mb-2">
                      <Star className="w-3 h-3 mr-1" /> Featured
                    </Badge>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    {item.operation_name && (
                      <p className="text-zinc-400 text-sm mt-1">{item.operation_name}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filters */}
      <section className="px-6 pb-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <Tabs value={type} onValueChange={setType}>
              <TabsList className="bg-zinc-800">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="screenshot">Screenshots</TabsTrigger>
                <TabsTrigger value="video">Videos</TabsTrigger>
                <TabsTrigger value="clip">Clips</TabsTrigger>
              </TabsList>
            </Tabs>
            
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search media..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Media Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1,2,3,4,5,6,7,8].map(i => (
                <Skeleton key={i} className="aspect-video rounded-lg" />
              ))}
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Image className="w-10 h-10 text-zinc-600" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No Media Found</h3>
              <p className="text-zinc-500">Check back after some operations!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredMedia.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02 }}
                  onClick={() => setSelectedMedia(item)}
                  className="group relative aspect-video rounded-lg overflow-hidden cursor-pointer bg-zinc-900"
                >
                  <img 
                    src={item.thumbnail_url || item.url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {item.type === 'video' && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-black/50 text-white">
                        <Video className="w-3 h-3 mr-1" /> Video
                      </Badge>
                    </div>
                  )}
                  
                  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white text-sm font-medium truncate">{item.title}</p>
                    <div className="flex items-center gap-3 text-xs text-zinc-400 mt-1">
                      {item.author_callsign && (
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" /> {item.author_callsign}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" /> {item.likes || 0}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Media Modal */}
      <Dialog open={!!selectedMedia} onOpenChange={() => setSelectedMedia(null)}>
        <DialogContent className="max-w-4xl bg-zinc-900 border-zinc-800 p-0">
          {selectedMedia && (
            <div>
              {selectedMedia.type === 'video' ? (
                <video 
                  src={selectedMedia.url} 
                  controls 
                  className="w-full rounded-t-lg"
                />
              ) : (
                <img 
                  src={selectedMedia.url}
                  alt={selectedMedia.title}
                  className="w-full rounded-t-lg"
                />
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white">{selectedMedia.title}</h3>
                <div className="flex items-center gap-4 mt-3 text-sm text-zinc-400">
                  {selectedMedia.author_callsign && (
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" /> {selectedMedia.author_callsign}
                    </span>
                  )}
                  {selectedMedia.operation_name && (
                    <span>Op: {selectedMedia.operation_name}</span>
                  )}
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" /> {selectedMedia.likes || 0} likes
                  </span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}