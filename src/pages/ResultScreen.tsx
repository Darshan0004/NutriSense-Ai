import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Zap, 
  AlertCircle, 
  CheckCircle2, 
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  RefreshCcw,
  ArrowRight,
  TrendingDown as TrendDownIcon,
  TrendingUp as TrendUpIcon,
  Minus as MinusIcon,
  MoveRight
} from 'lucide-react';
import HealthRing from '../components/HealthRing';
import { simulateFoodImpact } from '../utils/simulator';
import type { FoodItem, Goal, SimulationResult } from '../utils/simulator';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function ResultScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const { food, goal } = (location.state as { food: FoodItem, goal: Goal }) || {};

  const initialResult = useMemo(() => {
    if (!food || !goal) return null;
    return simulateFoodImpact(food, goal);
  }, [food, goal]);

  const [improvedResult, setImprovedResult] = useState<SimulationResult | null>(null);
  const [improvedFood, setImprovedFood] = useState<FoodItem | null>(null);
  const [isImproved, setIsImproved] = useState(false);

  if (!food || !goal || !initialResult) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Simulation Data Missing</h2>
        <p className="text-gray-400 mb-6">Please go back and select your food and goal.</p>
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-[#00ff88] text-black font-bold rounded-xl"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleImproveChoice = () => {
    let nextFood: FoodItem = food;
    if (['Pizza', 'Burger', 'Biryani'].includes(food)) {
      nextFood = 'Salad';
    } else if (food === 'Rice & Dal') {
      nextFood = 'Rice & Dal + Protein';
    }

    if (nextFood !== food) {
      const result = simulateFoodImpact(nextFood, goal);
      setImprovedResult(result);
      setImprovedFood(nextFood);
      setIsImproved(true);
    } else {
      // For already healthy food, we just show the same but marked as improved
      setImprovedResult(initialResult);
      setImprovedFood(food);
      setIsImproved(true);
    }
  };

  const currentResult = isImproved && improvedResult ? improvedResult : initialResult;
  const currentFoodName = isImproved && improvedFood ? improvedFood : food;

  return (
    <div className="flex flex-col min-h-full pt-10 pb-32 max-w-[800px] mx-auto w-full px-4">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-6"
      >
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/40 hover:text-[#00ff88] transition-colors font-bold uppercase tracking-widest text-[10px]"
        >
          <ArrowLeft className="w-4 h-4" /> Reset Simulation
        </button>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-8"
      >
        {/* Comparison Header (Only when improved) */}
        <AnimatePresence>
          {isImproved && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4 text-center overflow-hidden"
            >
              <p className="text-green-400 font-bold text-sm flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                Small changes can improve your outcome by up to 35%
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Score Section */}
        <motion.div variants={itemVariants} className="text-center">
          <HealthRing score={currentResult.score * 10} />
          <h1 className="text-2xl font-bold text-white mt-2">
            {isImproved ? `Optimized: ${currentFoodName}` : `Prediction for ${food}`}
          </h1>
          <p className="text-white/40 text-xs font-bold uppercase tracking-[0.2em] mt-1">Target: {goal}</p>
        </motion.div>

        {/* Comparison Card (The main feature) */}
        <AnimatePresence>
          {isImproved && improvedResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border-2 border-[#00ff88]/30 rounded-3xl p-6 shadow-[0_0_50px_rgba(0,255,136,0.1)]"
            >
              <div className="grid grid-cols-2 gap-8 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#00ff88] p-2 rounded-full z-10 hidden md:block">
                  <MoveRight className="w-4 h-4 text-black" />
                </div>
                
                {/* Before */}
                <div className="flex flex-col gap-4 opacity-50">
                  <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Original Choice</span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-xs">Score</span>
                      <span className="text-white font-bold">{initialResult.score}</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-white/40" style={{ width: `${initialResult.score * 10}%` }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Trend</span>
                    <span className="text-white text-xs font-bold">{initialResult.weightTrend}</span>
                  </div>
                </div>

                {/* After */}
                <div className="flex flex-col gap-4">
                  <span className="text-[#00ff88] text-[10px] font-bold uppercase tracking-widest">Improved Choice</span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-xs">Score</span>
                      <span className="text-[#00ff88] font-bold">{improvedResult.score}</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${improvedResult.score * 10}%` }}
                        className="h-full bg-[#00ff88]" 
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">Trend</span>
                    <span className="text-[#00ff88] text-xs font-bold">{improvedResult.weightTrend}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 7-Day Impact Section */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4">
          <h3 className="text-white/60 font-bold text-xs uppercase tracking-[0.2em] ml-2">7-Day Impact Simulation</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Weight Trend */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-white/20 transition-all group">
              <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Weight Trend</span>
              <div className={`p-4 rounded-full ${
                currentResult.weightTrend === 'Decrease' ? 'bg-green-500/10 text-green-400' : 
                currentResult.weightTrend === 'Increase' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
              }`}>
                {currentResult.weightTrend === 'Decrease' ? <TrendingDown className="w-8 h-8" /> : 
                 currentResult.weightTrend === 'Increase' ? <TrendingUp className="w-8 h-8" /> : <Minus className="w-8 h-8" />}
              </div>
              <span className="text-lg font-bold text-white">{currentResult.weightTrend}</span>
            </div>

            {/* Energy Level */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-white/20 transition-all group">
              <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Energy Level</span>
              <div className={`p-4 rounded-full ${
                currentResult.energy === 'High' ? 'bg-yellow-500/10 text-yellow-400' : 
                currentResult.energy === 'Low' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'
              }`}>
                <Zap className="w-8 h-8" />
              </div>
              <span className="text-lg font-bold text-white">{currentResult.energy}</span>
            </div>

            {/* Sugar Impact */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-3 hover:border-white/20 transition-all group">
              <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Sugar Impact</span>
              <div className={`p-4 rounded-full ${
                currentResult.sugar === 'Safe' ? 'bg-green-500/10 text-green-400' : 
                currentResult.sugar === 'Risky' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'
              }`}>
                {currentResult.sugar === 'Safe' ? <ShieldCheck className="w-8 h-8" /> : 
                 currentResult.sugar === 'Risky' ? <AlertCircle className="w-8 h-8" /> : <RefreshCcw className="w-8 h-8" />}
              </div>
              <span className="text-lg font-bold text-white">{currentResult.sugar}</span>
            </div>
          </div>
        </motion.div>

        {/* Explanation Card */}
        <motion.div variants={itemVariants} className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-xl">
          <div className="flex gap-4 items-start">
            <div className="bg-[#00ff88]/10 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-[#00ff88]" />
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">AI Analysis</h4>
              <p className="text-white/70 text-lg leading-relaxed">
                {currentResult.explanation}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Improved Choice Button (Only if not already improved) */}
        {!isImproved && (
          <motion.div variants={itemVariants} className="bg-gradient-to-br from-[#00ff88]/20 to-transparent border border-[#00ff88]/20 rounded-3xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <CheckCircle2 className="w-24 h-24 text-[#00ff88]" />
            </div>
            <div className="relative z-10">
              <span className="text-[#00ff88] font-bold text-xs uppercase tracking-[0.3em] mb-3 block">Better Choice Available</span>
              <h4 className="text-white text-2xl font-bold mb-4">
                {initialResult.betterAlternative}
              </h4>
              <button 
                onClick={handleImproveChoice}
                className="bg-[#00ff88] text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform"
              >
                Improve This Choice <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mt-4">
          <button
            onClick={() => navigate('/')}
            className="flex-1 py-5 px-8 bg-white/5 border border-white/10 text-white font-bold text-lg rounded-2xl hover:bg-white/10 transition-all"
          >
            Try Another Meal
          </button>
          {!isImproved ? (
            <button
              onClick={handleImproveChoice}
              className="flex-1 py-5 px-8 bg-[#00ff88] text-black font-black text-lg rounded-2xl shadow-[0_15px_30px_rgba(0,255,136,0.2)] hover:shadow-[0_20px_40px_rgba(0,255,136,0.3)] transition-all hover:-translate-y-1 active:translate-y-0"
            >
              Improve Choice
            </button>
          ) : (
            <button
              onClick={() => navigate('/')}
              className="flex-1 py-5 px-8 bg-[#00ff88] text-black font-black text-lg rounded-2xl shadow-[0_15px_30px_rgba(0,255,136,0.2)] hover:shadow-[0_20px_40px_rgba(0,255,136,0.3)] transition-all hover:-translate-y-1 active:translate-y-0"
            >
              Awesome, Start My Day
            </button>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
