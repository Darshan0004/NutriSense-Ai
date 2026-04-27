import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Utensils, 
  Target, 
  Sparkles, 
  ChevronDown,
  Info
} from 'lucide-react';
import type { FoodItem, Goal } from '../utils/simulator';
import { FOOD_ITEMS, GOALS } from '../utils/simulator';

export default function Home() {
  const [selectedFood, setSelectedFood] = useState<FoodItem | ''>('');
  const [selectedGoal, setSelectedGoal] = useState<Goal | ''>('');
  const navigate = useNavigate();

  const handleSimulate = () => {
    if (selectedFood && selectedGoal) {
      navigate('/result', { state: { food: selectedFood, goal: selectedGoal } });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
          What happens if you <span className="text-[#00ff88]">eat this?</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-lg mx-auto">
          Simulate the impact of your food choices before you decide.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-[600px] bg-[var(--color-dark-card)] border border-[var(--color-dark-card-border)] rounded-[2.5rem] p-8 md:p-12 shadow-2xl"
      >
        <div className="flex flex-col gap-8">
          {/* Select Food */}
          <div className="flex flex-col gap-3">
            <label className="text-white/60 font-bold ml-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em]">
              <Utensils className="w-4 h-4 text-[#00ff88]" /> Food Choice
            </label>
            <div className="relative group">
              <select 
                value={selectedFood}
                onChange={(e) => setSelectedFood(e.target.value as FoodItem)}
                className="w-full appearance-none bg-black/40 border border-white/10 text-white rounded-2xl px-6 py-5 outline-none focus:border-[#00ff88]/50 focus:ring-4 focus:ring-[#00ff88]/10 transition-all text-lg font-semibold group-hover:border-white/20"
              >
                <option value="" disabled>Select a food item...</option>
                {FOOD_ITEMS.map(f => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none group-focus-within:text-[#00ff88] transition-colors" />
            </div>
          </div>

          {/* Select Goal */}
          <div className="flex flex-col gap-3">
            <label className="text-white/60 font-bold ml-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em]">
              <Target className="w-4 h-4 text-[#00ff88]" /> Health Goal
            </label>
            <div className="relative group">
              <select 
                value={selectedGoal}
                onChange={(e) => setSelectedGoal(e.target.value as Goal)}
                className="w-full appearance-none bg-black/40 border border-white/10 text-white rounded-2xl px-6 py-5 outline-none focus:border-[#00ff88]/50 focus:ring-4 focus:ring-[#00ff88]/10 transition-all text-lg font-semibold group-hover:border-white/20"
              >
                <option value="" disabled>Select your goal...</option>
                {GOALS.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none group-focus-within:text-[#00ff88] transition-colors" />
            </div>
          </div>

          {/* Simulate Button */}
          <motion.button
            whileHover={{ scale: selectedFood && selectedGoal ? 1.02 : 1 }}
            whileTap={{ scale: selectedFood && selectedGoal ? 0.98 : 1 }}
            disabled={!selectedFood || !selectedGoal}
            onClick={handleSimulate}
            className={`w-full mt-4 py-6 px-8 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-all ${
              selectedFood && selectedGoal 
                ? 'bg-gradient-to-r from-[#00ff88] to-[#00cc66] text-black shadow-[0_20px_40px_rgba(0,255,136,0.2)] hover:shadow-[0_25px_50px_rgba(0,255,136,0.3)]' 
                : 'bg-white/5 text-white/20 border border-white/10 cursor-not-allowed'
            }`}
          >
            <Sparkles className={`w-6 h-6 ${selectedFood && selectedGoal ? 'animate-pulse' : ''}`} />
            Simulate Impact
          </motion.button>

          <p className="flex items-center justify-center gap-2 text-white/30 text-xs font-medium mt-2">
            <Info className="w-3 h-3" /> Rule-based prediction logic active
          </p>
        </div>
      </motion.div>
    </div>
  );
}
