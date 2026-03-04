import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { 
  Calendar, MapPin, Users, AlertTriangle, ArrowLeft, 
  UserPlus, UserMinus, Clock, Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const difficultyColors = {
  green: "bg-green-500/20 text-green-400 border-green-500/30",
  amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  red: "bg-red-500/20 text-red-400 border-red-500/30"
};

export default function OperationDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const operationId = urlParams.get('id');
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [isSignedUp, setIsSignedUp] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      const isAuth = await base44.auth.isAuthenticated();
      if (isAuth) {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      }
    };
    loadUser();
  }, []);

  const { data: operation, isLoading } = useQuery({
    queryKey: ['operation', operationId],
    queryFn: () => base44.entities.Operation.filter({ id: operationId }),
    enabled: !!operationId,
    select: (data) => data[0]
  });

  const { data: members = [] } = useQuery({
    queryKey: ['members'],
    queryFn: () => base44.entities.Member.list(),
  });

  useEffect(() => {
    if (operation && user) {
      setIsSignedUp(operation.participants?.includes(user.email));
    }
  }, [operation, user]);

  const signUpMutation = useMutation({
    mutationFn: async () => {
      const currentParticipants = operation.participants || [];
      if (isSignedUp) {
        return base44.entities.Operation.update(operation.id, {
          participants: currentParticipants.filter(p => p !== user.email)
        });
      } else {
        return base44.entities.Operation.update(operation.id, {
          participants: [...currentParticipants, user.email]
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['operation', operationId] });
      setIsSignedUp(!isSignedUp);
    }
  });

  const getParticipantDetails = (email) => {
    return members.find(m => m.user_email === email);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-80 w-full rounded-xl mb-8" />
          <Skeleton className="h-10 w-1/2 mb-4" />
          <Skeleton className="h-6 w-1/3 mb-8" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  if (!operation) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Operation Not Found</h2>
          <Link to={createPageUrl("Operations")}>
            <Button className="bg-amber-500 hover:bg-amber-600 text-black">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Operations
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const slotsRemaining = (operation.max_participants || 32) - (operation.participants?.length || 0);

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px]">
        <img 
          src={operation.image_url || "https://images.unsplash.com/photo-1569240651738-2c9b25872a91?w=1920&q=80"}
          alt={operation.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-10">
          <div className="max-w-4xl mx-auto">
            <Link to={createPageUrl("Operations")} className="inline-flex items-center text-zinc-400 hover:text-white mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Operations
            </Link>
            
            <div className="flex flex-wrap gap-3 mb-4">
              <Badge className={`${difficultyColors[operation.difficulty || 'amber']} border`}>
                <AlertTriangle className="w-3 h-3 mr-1" />
                {operation.difficulty?.toUpperCase() || 'AMBER'} THREAT
              </Badge>
              <Badge className="bg-zinc-800 text-zinc-300">
                {operation.status?.replace('_', ' ').toUpperCase() || 'UPCOMING'}
              </Badge>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white">{operation.name}</h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
              >
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-amber-500" />
                  Mission Briefing
                </h2>
                <p className="text-zinc-400 leading-relaxed whitespace-pre-line">
                  {operation.description || 'Mission details will be provided during the pre-operation briefing. Stand by for further intel.'}
                </p>
              </motion.div>

              {/* Participants */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
              >
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-amber-500" />
                  Signed Up ({operation.participants?.length || 0}/{operation.max_participants || 32})
                </h2>
                
                {operation.participants?.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {operation.participants.map((email, i) => {
                      const member = getParticipantDetails(email);
                      return (
                        <div key={i} className="flex items-center gap-3 bg-zinc-800/50 rounded-lg p-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={member?.avatar_url} />
                            <AvatarFallback className="bg-amber-500/20 text-amber-500">
                              {member?.callsign?.[0] || email[0].toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="overflow-hidden">
                            <p className="text-white font-medium text-sm truncate">
                              {member?.callsign || email.split('@')[0]}
                            </p>
                            {member?.role && (
                              <p className="text-zinc-500 text-xs">{member.role}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-zinc-500 text-center py-8">No operators signed up yet. Be the first!</p>
                )}
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3 text-zinc-300">
                  <Calendar className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-xs text-zinc-500 uppercase">Date & Time</p>
                    <p className="font-medium">
                      {operation.date ? format(new Date(operation.date), "EEE, MMM d, yyyy") : 'TBD'}
                    </p>
                    {operation.date && (
                      <p className="text-sm text-zinc-400">
                        {format(new Date(operation.date), "HH:mm")} UTC
                      </p>
                    )}
                  </div>
                </div>

                {operation.map && (
                  <div className="flex items-center gap-3 text-zinc-300">
                    <MapPin className="w-5 h-5 text-amber-500" />
                    <div>
                      <p className="text-xs text-zinc-500 uppercase">Location</p>
                      <p className="font-medium">{operation.map}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 text-zinc-300">
                  <Users className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-xs text-zinc-500 uppercase">Slots Remaining</p>
                    <p className="font-medium">{slotsRemaining} of {operation.max_participants || 32}</p>
                  </div>
                </div>
              </motion.div>

              {/* Sign Up Button */}
              {operation.status === 'upcoming' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {user ? (
                    <Button
                      onClick={() => signUpMutation.mutate()}
                      disabled={signUpMutation.isPending || (!isSignedUp && slotsRemaining === 0)}
                      className={`w-full py-6 text-lg font-semibold ${
                        isSignedUp 
                          ? "bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30" 
                          : "bg-amber-500 hover:bg-amber-600 text-black"
                      }`}
                    >
                      {isSignedUp ? (
                        <>
                          <UserMinus className="w-5 h-5 mr-2" />
                          Cancel Sign Up
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-5 h-5 mr-2" />
                          {slotsRemaining === 0 ? "Operation Full" : "Sign Up"}
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button
                      onClick={() => base44.auth.redirectToLogin()}
                      className="w-full py-6 text-lg font-semibold bg-amber-500 hover:bg-amber-600 text-black"
                    >
                      Log In to Sign Up
                    </Button>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}