import { motion } from "framer-motion";
import { type LucideIcon, ArrowUpRight } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
  color?: string;
  iconColor?: string;
  className?: string;
}

export function ServiceCard({ icon: Icon, title, description, delay = 0, color, iconColor, className }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className={`group p-8 rounded-3xl bg-white border border-gray-100 shadow-lg shadow-gray-200/50 hover:shadow-2xl hover:border-primary/30 transition-all duration-500 relative overflow-hidden cursor-pointer ${className || ''}`}
    >
      {/* Animated background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color || 'from-violet-500/5 to-emerald-500/5'} transition-all duration-500`} />
      
      {/* Decorative corner shape */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-[100px] -mr-8 -mt-8 transition-all duration-500 group-hover:scale-125" />
      
      {/* Floating particles on hover */}
      <div className="absolute top-4 right-4 w-2 h-2 bg-primary/30 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-float transition-opacity duration-300" />
      <div className="absolute top-8 right-12 w-1.5 h-1.5 bg-blue-400/30 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-float-reverse transition-opacity duration-300" style={{ animationDelay: '0.2s' }} />
      
      {/* Icon container with animation */}
      <motion.div 
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
        className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-emerald-600 text-white shadow-lg shadow-violet-500/30 transition-all duration-500 relative z-10 flex items-center justify-center mb-6 group-hover:shadow-violet-500/50`}
      >
        <Icon className="w-8 h-8" />
      </motion.div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-violet-600 transition-colors duration-300">{title}</h3>
          <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-violet-600 translate-x-0 transition-all duration-300" />
        </div>
        <p className="text-slate-700 leading-relaxed font-medium">{description}</p>
      </div>
      
      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-emerald-500 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
}
