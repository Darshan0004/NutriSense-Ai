import { motion } from 'framer-motion';

interface HealthRingProps {
  score: number; // 0 to 100
}

export default function HealthRing({ score }: HealthRingProps) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Determine color based on score (1-10 range mapping)
  const getColors = () => {
    if (score < 50) return { main: '#ff4d4d', glow: 'rgba(255, 77, 77, 0.3)', text: 'text-red-400' };
    if (score < 80) return { main: '#ffcc00', glow: 'rgba(255, 204, 0, 0.3)', text: 'text-yellow-400' };
    return { main: '#00ff88', glow: 'rgba(0, 255, 136, 0.3)', text: 'text-[#00ff88]' };
  };

  const colors = getColors();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="relative flex items-center justify-center w-56 h-56 mx-auto my-4"
    >
      {/* Background glowing circle */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full blur-2xl"
        style={{ backgroundColor: colors.main }}
      ></motion.div>
      
      <svg className="w-full h-full transform -rotate-90 z-10" viewBox="0 0 160 160">
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="14"
          fill="none"
        />
        <motion.circle
          cx="80"
          cy="80"
          r={radius}
          stroke={colors.main}
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center"
        >
          <span className={`text-6xl font-black tracking-tighter ${colors.text}`}>
            {score / 10}
          </span>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-[0.3em] mt-1">Health Score</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
