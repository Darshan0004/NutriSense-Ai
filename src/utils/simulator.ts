export const FOOD_ITEMS = ['Pizza', 'Burger', 'Biryani', 'Rice & Dal', 'Rice & Dal + Protein', 'Salad', 'Roti & Sabzi', 'Juice'] as const;
export const GOALS = ['Weight Loss', 'Muscle Gain', 'Sugar Control', 'General Health'] as const;

export type FoodItem = (typeof FOOD_ITEMS)[number];
export type Goal = (typeof GOALS)[number];

export interface SimulationResult {
  score: number;
  weightTrend: 'Increase' | 'Stable' | 'Decrease';
  energy: 'Low' | 'Medium' | 'High';
  sugar: 'Risky' | 'Moderate' | 'Safe';
  explanation: string;
  betterAlternative: string;
}

export function simulateFoodImpact(food: FoodItem, goal: Goal): SimulationResult {
  const unhealthy = ['Pizza', 'Burger', 'Biryani'];
  const balanced = ['Rice & Dal', 'Roti & Sabzi'];
  const healthy = ['Salad', 'Juice', 'Rice & Dal + Protein'];

  let score = 5;
  let weightTrend: 'Increase' | 'Stable' | 'Decrease' = 'Stable';
  let energy: 'Low' | 'Medium' | 'High' = 'Medium';
  let sugar: 'Risky' | 'Moderate' | 'Safe' = 'Moderate';
  let explanation = '';
  let betterAlternative = '';

  if (goal === 'Weight Loss') {
    if (unhealthy.includes(food)) {
      score = Math.floor(Math.random() * 3) + 3; // 3-5
      weightTrend = 'Increase';
      energy = 'Low';
      sugar = 'Risky';
      explanation = "This choice may slow your weight loss due to high calories and fat.";
    } else if (balanced.includes(food)) {
      score = Math.floor(Math.random() * 2) + 6; // 6-7
      weightTrend = 'Stable';
      energy = 'Medium';
      sugar = 'Moderate';
      explanation = "A balanced choice, but portion control is key for weight loss.";
    } else {
      score = Math.floor(Math.random() * 3) + 8; // 8-10
      weightTrend = 'Decrease';
      energy = 'High';
      sugar = 'Safe';
      explanation = "Excellent choice for weight loss! High volume and nutrient-dense.";
    }
  } else if (goal === 'Muscle Gain') {
    if (unhealthy.includes(food)) {
      score = Math.floor(Math.random() * 2) + 5; // 5-6
      weightTrend = 'Increase';
      energy = 'Medium';
      sugar = 'Risky';
      explanation = "Provides calories, but lacks quality protein for clean muscle gain.";
    } else if (balanced.includes(food)) {
      score = Math.floor(Math.random() * 2) + 7; // 7-8
      weightTrend = 'Stable';
      energy = 'Medium';
      sugar = 'Moderate';
      explanation = "Good base of carbs and protein. Supports recovery.";
    } else {
      score = Math.floor(Math.random() * 2) + 6; // 6-7
      weightTrend = 'Stable';
      energy = 'Medium';
      sugar = 'Safe';
      explanation = "Healthy, but ensure you're getting enough total calories for growth.";
    }
  } else if (goal === 'Sugar Control') {
    if (unhealthy.includes(food)) {
      score = Math.floor(Math.random() * 2) + 3; // 3-4
      weightTrend = 'Increase';
      energy = 'Low';
      sugar = 'Risky';
      explanation = "High refined carbs and sugars will cause a rapid insulin spike.";
    } else if (balanced.includes(food)) {
      score = Math.floor(Math.random() * 2) + 6; // 6-7
      weightTrend = 'Stable';
      energy = 'Medium';
      sugar = 'Moderate';
      explanation = "Fiber in these choices helps moderate blood sugar impact.";
    } else {
      score = Math.floor(Math.random() * 2) + 8; // 8-9
      weightTrend = 'Stable';
      energy = 'High';
      sugar = 'Safe';
      explanation = "Safe choice. Minimal impact on blood glucose levels.";
    }
  } else { // General Health
    if (unhealthy.includes(food)) {
      score = Math.floor(Math.random() * 2) + 4; // 4-5
      weightTrend = 'Increase';
      energy = 'Low';
      sugar = 'Risky';
      explanation = "Processsed ingredients may lead to inflammation over time.";
    } else if (balanced.includes(food)) {
      score = Math.floor(Math.random() * 2) + 7; // 7-8
      weightTrend = 'Stable';
      energy = 'Medium';
      sugar = 'Moderate';
      explanation = "Wholesome and nourishing for everyday well-being.";
    } else {
      score = Math.floor(Math.random() * 3) + 8; // 8-10
      weightTrend = 'Stable';
      energy = 'High';
      sugar = 'Safe';
      explanation = "Perfect choice! Packed with antioxidants and micronutrients.";
    }
  }

  // Generate alternatives
  if (unhealthy.includes(food)) {
    betterAlternative = "Salad or Roti & Sabzi";
  } else if (food === 'Rice & Dal') {
    betterAlternative = "Rice & Dal + Protein";
  } else if (balanced.includes(food)) {
    betterAlternative = "Add protein like eggs or paneer";
  } else {
    betterAlternative = "Great choice, keep it up";
  }

  return {
    score,
    weightTrend,
    energy,
    sugar,
    explanation,
    betterAlternative
  };
}
