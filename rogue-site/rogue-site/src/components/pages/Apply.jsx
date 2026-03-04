import React, { useState } from 'react';
import { useMutation } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { 
  FileText, Send, CheckCircle, User, Mail, 
  MessageSquare, Clock, Globe, Target, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const requirements = [
  "Must be 18 years or older",
  "Working microphone for voice communication",
  "Discord account for coordination",
  "Ability to attend at least 2 operations per month",
  "Respectful attitude and willingness to learn"
];

export default function Apply() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    callsign: '',
    email: '',
    discord: '',
    age: '',
    timezone: '',
    experience: '',
    preferred_role: '',
    availability: '',
    why_join: ''
  });

  const submitMutation = useMutation({
    mutationFn: (data) => base44.entities.Application.create({
      ...data,
      age: parseInt(data.age) || null,
      status: 'pending'
    }),
    onSuccess: () => setSubmitted(true)
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Application Submitted</h2>
          <p className="text-zinc-400 mb-6">
            Thank you for your interest in Task Force Phantom. Our recruitment team will 
            review your application and reach out via Discord within 48-72 hours.
          </p>
          <p className="text-amber-500 text-sm">
            Stand by for further instructions, recruit.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1920&q=80"
            alt="Apply"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/80 to-zinc-950" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">Recruitment</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-4">Enlist Today</h1>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
              Begin your journey with Task Force Phantom. Complete the application below 
              and our recruitment team will be in touch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 sticky top-28">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-500" />
                  Requirements
                </h3>
                <ul className="space-y-3">
                  {requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
                
                <div className="mt-6 pt-6 border-t border-zinc-800">
                  <p className="text-xs text-zinc-500">
                    Questions? Reach out to us on Discord before applying.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-zinc-300 flex items-center gap-2">
                      <User className="w-4 h-4 text-amber-500" />
                      Callsign *
                    </Label>
                    <Input
                      required
                      placeholder="Your in-game name"
                      value={formData.callsign}
                      onChange={(e) => handleChange('callsign', e.target.value)}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-zinc-300 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-amber-500" />
                      Email *
                    </Label>
                    <Input
                      required
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-zinc-300 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-amber-500" />
                      Discord Username *
                    </Label>
                    <Input
                      required
                      placeholder="username#0000"
                      value={formData.discord}
                      onChange={(e) => handleChange('discord', e.target.value)}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-zinc-300 flex items-center gap-2">
                      <User className="w-4 h-4 text-amber-500" />
                      Age *
                    </Label>
                    <Input
                      required
                      type="number"
                      min="18"
                      placeholder="18+"
                      value={formData.age}
                      onChange={(e) => handleChange('age', e.target.value)}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-zinc-300 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-amber-500" />
                      Timezone
                    </Label>
                    <Select value={formData.timezone} onValueChange={(v) => handleChange('timezone', v)}>
                      <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EST">EST (UTC-5)</SelectItem>
                        <SelectItem value="CST">CST (UTC-6)</SelectItem>
                        <SelectItem value="MST">MST (UTC-7)</SelectItem>
                        <SelectItem value="PST">PST (UTC-8)</SelectItem>
                        <SelectItem value="GMT">GMT (UTC+0)</SelectItem>
                        <SelectItem value="CET">CET (UTC+1)</SelectItem>
                        <SelectItem value="EET">EET (UTC+2)</SelectItem>
                        <SelectItem value="AEST">AEST (UTC+10)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-zinc-300 flex items-center gap-2">
                      <Target className="w-4 h-4 text-amber-500" />
                      Preferred Role
                    </Label>
                    <Select value={formData.preferred_role} onValueChange={(v) => handleChange('preferred_role', v)}>
                      <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Rifleman">Rifleman</SelectItem>
                        <SelectItem value="Grenadier">Grenadier</SelectItem>
                        <SelectItem value="Marksman">Marksman</SelectItem>
                        <SelectItem value="Medic">Medic</SelectItem>
                        <SelectItem value="Engineer">Engineer</SelectItem>
                        <SelectItem value="Team Lead">Team Lead</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
 