import React from 'react';
import { motion } from "framer-motion";
import { 
  Shield, Target, Users, Radio, Award, 
  Clock, MessageSquare, Crosshair, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const values = [
  {
    icon: Target,
    title: "Tactical Excellence",
    description: "We prioritize realistic tactics and coordinated maneuvers over run-and-gun gameplay."
  },
  {
    icon: Radio,
    title: "Communication",
    description: "Clear, professional comms are the backbone of every successful operation."
  },
  {
    icon: Users,
    title: "Teamwork",
    description: "Individual skill matters, but victory comes through coordinated team effort."
  },
  {
    icon: Award,
    title: "Respect",
    description: "We maintain a respectful, mature environment for all members regardless of skill level."
  }
];

const timeline = [
  { year: "2020", event: "Task Force Phantom founded", description: "Started as a small group of friends seeking authentic tactical gameplay" },
  { year: "2021", event: "First 50 members", description: "Grew into a structured unit with dedicated leadership" },
  { year: "2022", event: "Multi-game expansion", description: "Expanded operations across multiple tactical simulation titles" },
  { year: "2023", event: "Community milestone", description: "Celebrated 100+ members and 200+ operations completed" },
  { year: "2024", event: "Present day", description: "Continuing to provide authentic tactical gaming experiences" }
];

export default function About() {
  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Hero */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534996858221-380b92700493?w=1920&q=80"
            alt="About"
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
            <div className="flex items-center justify-center gap-3 mb-6">
              <Shield className="w-12 h-12 text-amber-500" />
            </div>
            <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">About Us</span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mt-4">Task Force Phantom</h1>
            <p className="text-zinc-400 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
              We are an elite tactical simulation community dedicated to authentic military operations 
              in gaming. Founded on principles of teamwork, discipline, and tactical excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-6 bg-zinc-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Crosshair className="w-10 h-10 text-amber-500 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl mx-auto">
              To provide an immersive, tactical gaming experience that emphasizes coordination, 
              communication, and realistic military procedures. We create an environment where 
              players can experience the thrill of coordinated operations while building lasting 
              friendships within our community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">What We Stand For</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">Our Core Values</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 p-6 bg-zinc-900/50 border border-zinc-800 rounded-xl"
              >
                <div className="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <value.icon className="w-7 h-7 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6 bg-zinc-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Clock className="w-10 h-10 text-amber-500 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white">Our History</h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-zinc-800 md:left-1/2" />

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-8 w-4 h-4 bg-amber-500 rounded-full -translate-x-1/2 md:left-1/2" />
                
                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <span className="text-amber-500 font-mono font-bold text-lg">{item.year}</span>
                  <h3 className="text-xl font-semibold text-white mt-1">{item.event}</h3>
                  <p className="text-zinc-400 mt-2">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Games */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-amber-500 font-mono text-sm tracking-wider uppercase">Our Games</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">Where We Operate</h2>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
              We run operations across multiple tactical simulation titles.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "ARMA 3", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b2b0e?w=400&q=80" },
              { name: "Squad", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&q=80" },
              { name: "Hell Let Loose", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&q=80" },
              { name: "Ground Branch", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80" }
            ].map((game, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden"
              >
                <img 
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-lg font-bold text-white">{game.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <MessageSquare className="w-12 h-12 text-amber-500 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Join?</h2>
            <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto">
              If our values resonate with you and you're looking for an authentic tactical 
              gaming experience, we'd love to have you on our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={createPageUrl("Apply")}>
                <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-10 py-6 text-lg group">
                  Apply Now
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to={createPageUrl("Operations")}>
                <Button size="lg" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800 px-10 py-6 text-lg">
                  View Operations
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}