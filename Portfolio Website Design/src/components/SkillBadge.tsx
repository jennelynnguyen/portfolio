import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface SkillBadgeProps {
  name: string;
  icon: LucideIcon;
  index: number;
}

export function SkillBadge({ name, icon: Icon, index }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-3 px-5 py-3 bg-white/80 backdrop-blur-sm rounded-lg shadow-md hover:shadow-lg transition-all border border-blue-100"
    >
      <Icon className="w-5 h-5 text-blue-600" />
      <span className="text-slate-700">{name}</span>
    </motion.div>
  );
}
