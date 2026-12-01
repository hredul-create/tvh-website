"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../Button";
import ContactModal from "../ContactModal";

export default function FinalCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <section className="py-24 bg-[#09090b] relative">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-gradient-to-br from-[#141419] to-[#0A0A0D] border border-white/10 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)]">
            
            {/* Confetti / blobs bg */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-perk/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-perk/10 rounded-full blur-[80px]" />
            
            <div className="relative z-10">
              <motion.h2 
                className="text-3xl sm:text-4xl md:text-5xl font-medium text-white mb-6 text-balance tracking-[-0.03em]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Ready to host <span className="font-serif italic font-normal text-brand-perk">the perfect party?</span>
              </motion.h2>
              
              <motion.p 
                className="text-white/80 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-medium"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Join 1000+ happy hosts in Bangalore who threw unforgettable parties without lifting a finger.
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Button 
                  size="lg" 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-brand-perk text-[#14140F] hover:bg-[#a6e546] shadow-[0_0_25px_rgba(190,255,80,0.3)] w-full sm:w-auto font-bold tracking-wide uppercase cursor-pointer"
                >
                  Book Your Party
                </Button>
                <Button 
                  size="lg" 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-transparent border-2 border-white/20 text-white hover:bg-white/5 hover:border-white/50 w-full sm:w-auto font-bold tracking-wide uppercase cursor-pointer"
                >
                  Talk to an Expert
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
