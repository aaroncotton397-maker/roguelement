import React from 'react';
import { Target, Users, Radio, Award, Shield, Map } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Target,
    title: "Authentic Tactics",
    description: "Real military procedures and tactics adapted for simulation gaming"
  },
  {
    icon: Users,
    title: "Structured Units",
    description: "Organized fireteams, squads, and platoons with clear chain of command"
  },
  {
    icon: Radio,
    title: "Clear Comms",
    description: "Professional radio procedures and communication protocols"
  },
  {
    icon: Map,
    title: "Custom Operations",
    description: "Weekly missions with unique scenarios and objectives"
  },
  {
    icon: Award,
    title: "Progression System",
    description: "Earn ranks, specializations, and recognition for your service"
  },
  {
    icon: Shield,
    title: "Brotherhood",
    description: "A tight-knit community built on respect and camaraderie"
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-24 px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">What We Offer</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            The TacSim Experience
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-zinc-900/50 border border-zinc-800 rounded-lg hover:border-amber-500/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center mb-5 group-hover:bg-amber-500/20 transition-colors">
                <feature.icon className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}