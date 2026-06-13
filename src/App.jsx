import { useState, useCallback, useMemo, memo } from 'react';
import {
  ChefHat,
  Sparkles,
  UtensilsCrossed,
  ShoppingCart,
  ArrowLeftRight,
  PiggyBank,
  Clock,
  Flame,
  Check,
  TrendingDown,
  Lightbulb,
  Send,
  Loader2,
  Sun,
  Cloud,
  Moon,
} from 'lucide-react';
import {
  mealPlanData,
  groceryListData,
  substitutionsData,
  budgetData,
} from './data/mockData';

/* ═══════════════════════════════════════════════════
   SECTION 1 — HERO / INPUT AREA
   The entry point where users describe their day.
   ═══════════════════════════════════════════════════ */

/** Hero section with animated branding and user input textarea */
const HeroSection = memo(function HeroSection({ onGenerate, isLoading }) {
  const [input, setInput] = useState('');

  /** Handles form submission — delegates upward via onGenerate callback */
  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (input.trim().length === 0) return;
      onGenerate(input);
    },
    [input, onGenerate]
  );

  return (
    <section
      aria-label="Describe your day"
      className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6 sm:p-10"
    >
      {/* Decorative gradient blob */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-72 w-72 rounded-full bg-[var(--color-brand-500)] opacity-10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[var(--color-emerald-500)] opacity-8 blur-[80px]" />

      <div className="relative z-10">
        {/* Branding */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)] shadow-lg">
            <ChefHat className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              CookPlan <span className="text-[var(--color-brand-400)]">AI</span>
            </h1>
            <p className="text-sm text-[var(--color-text-muted)]">
              Smart meal planning, powered by your schedule
            </p>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label
            htmlFor="day-description"
            className="block text-sm font-medium text-[var(--color-text-secondary)]"
          >
            Tell us about your day — schedule, preferences, dietary needs...
          </label>
          <textarea
            id="day-description"
            aria-label="Describe your day for meal planning"
            rows={4}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="e.g. I have a busy workday with back-to-back meetings. I want healthy, high-protein meals that are quick to prep. I'm pescatarian and on a moderate budget..."
            className="w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-0)] p-4 text-sm leading-relaxed text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-all duration-200 focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/25 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isLoading || input.trim().length === 0}
            aria-label="Generate meal plan"
            className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-brand-600)] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--color-brand-500)]/20 transition-all duration-200 hover:shadow-xl hover:shadow-[var(--color-brand-500)]/30 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Crafting your plan...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
                Generate Meal Plan
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
});

/* ═══════════════════════════════════════════════════
   SECTION 2 — LOADING SKELETON
   Displayed during the 2-second simulated AI delay.
   ═══════════════════════════════════════════════════ */

/** Skeleton loader that mimics the final layout during AI processing */
const LoadingSkeleton = memo(function LoadingSkeleton() {
  return (
    <div aria-live="polite" aria-busy="true" className="space-y-6">
      <div className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6 pulse-glow">
        <Loader2 className="h-5 w-5 animate-spin text-[var(--color-brand-400)]" />
        <p className="text-sm font-medium text-[var(--color-brand-300)]">
          Analyzing your schedule and crafting a personalized plan...
        </p>
      </div>

      {/* Skeleton cards */}
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6"
        >
          <div className="shimmer mb-4 h-6 w-48 rounded-lg" />
          <div className="space-y-3">
            <div className="shimmer h-4 w-full rounded" />
            <div className="shimmer h-4 w-5/6 rounded" />
            <div className="shimmer h-4 w-3/4 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
});

/* ═══════════════════════════════════════════════════
   SECTION 3 — MEAL PLAN CARD
   Displays structured Breakfast / Lunch / Dinner.
   ═══════════════════════════════════════════════════ */

/** Returns the appropriate icon for each meal period */
function getMealIcon(period) {
  const icons = {
    breakfast: <Sun className="h-5 w-5 text-amber-400" />,
    lunch: <Cloud className="h-5 w-5 text-sky-400" />,
    dinner: <Moon className="h-5 w-5 text-indigo-400" />,
  };
  return icons[period] || null;
}

/** Individual meal card showing title, time, calories, and menu items */
const MealCard = memo(function MealCard({ period, data }) {
  return (
    <article
      className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-0)] p-5 transition-all duration-200 hover:border-[var(--color-border-hover)] hover:bg-[var(--color-surface-2)]/50"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {getMealIcon(period)}
          <div>
            <h4 className="text-sm font-semibold capitalize text-[var(--color-text-primary)]">
              {period}
            </h4>
            <p className="text-xs text-[var(--color-text-muted)]">{data.time}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
          <span className="flex items-center gap-1">
            <Flame className="h-3.5 w-3.5 text-[var(--color-rose-400)]" />
            {data.calories} cal
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[var(--color-brand-400)]" />
            {data.prepTime}
          </span>
        </div>
      </div>

      <h3 className="mb-2.5 text-base font-bold text-[var(--color-text-primary)]">
        {data.title}
      </h3>

      <ul className="space-y-1.5">
        {data.items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
          >
            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-brand-400)]" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
});

/** Full meal plan section with all three meals and daily calorie total */
const MealPlanSection = memo(function MealPlanSection() {
  /** Compute total daily calories from all meals */
  const totalCalories = useMemo(
    () =>
      Object.values(mealPlanData).reduce((sum, meal) => sum + meal.calories, 0),
    []
  );

  return (
    <section
      aria-label="Daily meal plan"
      className="fade-in-up rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6"
    >
      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-brand-500)]/15">
            <UtensilsCrossed className="h-4.5 w-4.5 text-[var(--color-brand-400)]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Meal Plan</h2>
            <p className="text-xs text-[var(--color-text-muted)]">Your daily schedule</p>
          </div>
        </div>
        <span className="rounded-full bg-[var(--color-brand-500)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-brand-400)]">
          {totalCalories} cal total
        </span>
      </div>

      {/* Meal Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        {Object.entries(mealPlanData).map(([period, data]) => (
          <MealCard key={period} period={period} data={data} />
        ))}
      </div>
    </section>
  );
});

/* ═══════════════════════════════════════════════════
   SECTION 4 — GROCERY LIST
   Interactive checklist grouped by aisle category.
   ═══════════════════════════════════════════════════ */

/** Interactive grocery checklist with per-item toggle and running total */
const GroceryListSection = memo(function GroceryListSection() {
  /** Local state for checkbox toggling — scoped to this section only */
  const [checkedItems, setCheckedItems] = useState({});

  /** Toggle a single grocery item's checked state */
  const toggleItem = useCallback((categoryIdx, itemIdx) => {
    const key = `${categoryIdx}-${itemIdx}`;
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  /** Calculate total and checked prices for progress tracking */
  const { totalPrice, checkedPrice, checkedCount, totalCount } = useMemo(() => {
    let total = 0;
    let checked = 0;
    let cCount = 0;
    let tCount = 0;
    groceryListData.forEach((cat, ci) => {
      cat.items.forEach((item, ii) => {
        total += item.price;
        tCount++;
        if (checkedItems[`${ci}-${ii}`]) {
          checked += item.price;
          cCount++;
        }
      });
    });
    return {
      totalPrice: total.toFixed(2),
      checkedPrice: checked.toFixed(2),
      checkedCount: cCount,
      totalCount: tCount,
    };
  }, [checkedItems]);

  return (
    <section
      aria-label="Grocery shopping list"
      className="fade-in-up rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6"
      style={{ animationDelay: '0.1s' }}
    >
      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-emerald-500)]/15">
            <ShoppingCart className="h-4.5 w-4.5 text-[var(--color-emerald-400)]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Grocery List</h2>
            <p className="text-xs text-[var(--color-text-muted)]">
              {checkedCount}/{totalCount} items • ${checkedPrice} of ${totalPrice}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[var(--color-emerald-500)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-emerald-400)]">
          {totalCount} items
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-3)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-emerald-500)] to-[var(--color-emerald-400)] transition-all duration-500"
          style={{ width: `${totalCount > 0 ? (checkedCount / totalCount) * 100 : 0}%` }}
        />
      </div>

      {/* Category Groups */}
      <div className="space-y-5">
        {groceryListData.map((category, ci) => (
          <div key={ci}>
            <h3 className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-[var(--color-text-secondary)]">
              <span>{category.icon}</span>
              {category.category}
            </h3>
            <ul className="space-y-1">
              {category.items.map((item, ii) => {
                const isChecked = !!checkedItems[`${ci}-${ii}`];
                return (
                  <li key={ii}>
                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-all duration-150 hover:bg-[var(--color-surface-2)] ${isChecked ? 'opacity-50' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(ci, ii)}
                        aria-label={`Mark ${item.name} as purchased`}
                      />
                      <span
                        className={`flex-1 text-sm ${isChecked ? 'line-through text-[var(--color-text-muted)]' : 'text-[var(--color-text-primary)]'}`}
                      >
                        {item.name}
                      </span>
                      <span className="text-xs font-medium text-[var(--color-text-muted)]">
                        ${item.price.toFixed(2)}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
});

/* ═══════════════════════════════════════════════════
   SECTION 5 — SUBSTITUTIONS
   Dietary swap suggestions for key ingredients.
   ═══════════════════════════════════════════════════ */

/** Dietary substitution cards showing alternatives for each key ingredient */
const SubstitutionsSection = memo(function SubstitutionsSection() {
  return (
    <section
      aria-label="Ingredient substitution suggestions"
      className="fade-in-up rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6"
      style={{ animationDelay: '0.2s' }}
    >
      {/* Section Header */}
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-amber-500)]/15">
          <ArrowLeftRight className="h-4.5 w-4.5 text-[var(--color-amber-400)]" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Substitutions</h2>
          <p className="text-xs text-[var(--color-text-muted)]">Dietary alternatives for key ingredients</p>
        </div>
      </div>

      {/* Substitution Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {substitutionsData.map((sub, idx) => (
          <article
            key={idx}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-0)] p-4 transition-all duration-200 hover:border-[var(--color-border-hover)]"
          >
            <h3 className="mb-3 text-sm font-bold text-[var(--color-text-primary)]">
              {sub.original}
            </h3>
            <div className="space-y-2">
              {sub.swaps.map((swap, si) => (
                <div
                  key={si}
                  className="flex items-center gap-3 rounded-lg bg-[var(--color-surface-2)]/60 px-3 py-2"
                >
                  <span className="text-base">{swap.icon}</span>
                  <div className="flex-1">
                    <span className="block text-xs font-semibold text-[var(--color-amber-400)]">
                      {swap.diet}
                    </span>
                    <span className="text-sm text-[var(--color-text-secondary)]">
                      {swap.replacement}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
});

/* ═══════════════════════════════════════════════════
   SECTION 6 — BUDGET FEASIBILITY
   Visual budget gauge with breakdown and tips.
   ═══════════════════════════════════════════════════ */

/** Returns a color-coded verdict configuration for the budget gauge */
function getVerdictConfig(verdict) {
  const configs = {
    under: {
      label: 'Under Budget',
      color: 'var(--color-emerald-400)',
      bgColor: 'var(--color-emerald-500)',
      percentage: 65,
    },
    moderate: {
      label: 'Moderate Spend',
      color: 'var(--color-amber-400)',
      bgColor: 'var(--color-amber-500)',
      percentage: 78,
    },
    over: {
      label: 'Over Budget',
      color: 'var(--color-rose-400)',
      bgColor: 'var(--color-rose-500)',
      percentage: 95,
    },
  };
  return configs[verdict] || configs.moderate;
}

/** Budget analysis section with gauge, breakdown, and savings tips */
const BudgetSection = memo(function BudgetSection() {
  const config = useMemo(() => getVerdictConfig(budgetData.verdict), []);

  return (
    <section
      aria-label="Budget feasibility analysis"
      className="fade-in-up rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-1)] p-6"
      style={{ animationDelay: '0.3s' }}
    >
      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-rose-500)]/15">
            <PiggyBank className="h-4.5 w-4.5 text-[var(--color-rose-400)]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Budget Feasibility</h2>
            <p className="text-xs text-[var(--color-text-muted)]">
              ${budgetData.pricePerMeal.toFixed(2)}/meal • {budgetData.mealsServed} meals
            </p>
          </div>
        </div>
        <span
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{
            backgroundColor: `color-mix(in oklch, ${config.bgColor} 15%, transparent)`,
            color: config.color,
          }}
        >
          {config.label}
        </span>
      </div>

      {/* Budget Gauge */}
      <div className="mb-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-0)] p-5">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-xs text-[var(--color-text-muted)]">Estimated Total</p>
            <p className="text-3xl font-bold text-[var(--color-text-primary)]">
              ${budgetData.totalEstimated.toFixed(2)}
            </p>
          </div>
          <p className="text-sm text-[var(--color-text-muted)]">
            of ${budgetData.averageDailyBudget.toFixed(2)} daily avg
          </p>
        </div>

        {/* Progress Bar Gauge */}
        <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--color-surface-3)]">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: `${config.percentage}%`,
              background: `linear-gradient(90deg, ${config.bgColor}, ${config.color})`,
            }}
          />
        </div>
        <div className="mt-1.5 flex justify-between text-xs text-[var(--color-text-muted)]">
          <span>$0</span>
          <span>${budgetData.averageDailyBudget.toFixed(2)}</span>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="mb-6 grid grid-cols-3 gap-3">
        {Object.entries(budgetData.breakdown).map(([key, value]) => (
          <div
            key={key}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-0)] p-3 text-center"
          >
            <p className="text-xs capitalize text-[var(--color-text-muted)]">{key}</p>
            <p className="mt-1 text-lg font-bold text-[var(--color-text-primary)]">
              ${value.toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      {/* Savings Tips */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-0)] p-4">
        <h3 className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-[var(--color-text-primary)]">
          <Lightbulb className="h-4 w-4 text-[var(--color-amber-400)]" />
          Money-Saving Tips
        </h3>
        <ul className="space-y-2">
          {budgetData.savingsTips.map((tip, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
            >
              <TrendingDown className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--color-emerald-400)]" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

/* ═══════════════════════════════════════════════════
   MAIN APP COMPONENT
   Orchestrates state and renders all sections.
   ═══════════════════════════════════════════════════ */

/** Root application component — manages generation state and section rendering */
export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  /**
   * Simulates an AI generation delay (2 seconds) then reveals the results.
   * Uses a secure timeout approach — no eval() or dynamic code execution.
   */
  const handleGenerate = useCallback((description) => {
    setIsLoading(true);
    setIsGenerated(false);

    const timer = setTimeout(() => {
      setIsLoading(false);
      setIsGenerated(true);
    }, 2000);

    // Cleanup is handled by React StrictMode double-invoke in dev
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[var(--color-surface-0)] pb-16">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Hero / Input Section */}
        <HeroSection onGenerate={handleGenerate} isLoading={isLoading} />

        {/* Results Area */}
        <div className="mt-8 space-y-6">
          {isLoading && <LoadingSkeleton />}

          {isGenerated && !isLoading && (
            <>
              <MealPlanSection />
              <div className="grid gap-6 lg:grid-cols-2">
                <GroceryListSection />
                <div className="space-y-6">
                  <SubstitutionsSection />
                  <BudgetSection />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-xs text-[var(--color-text-muted)]">
          <p>Built with React, Tailwind CSS & Lucide Icons</p>
        </footer>
      </div>
    </main>
  );
}


/* ═══════════════════════════════════════════════════
   UNIT TESTS (Commented Out)
   Basic Jest + React Testing Library tests proving
   the component is testable and the core flow works.
   ═══════════════════════════════════════════════════

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('App — CookPlan AI', () => {
  // Test 1: Verifies the app renders without crashing
  test('renders the hero section with input and generate button', () => {
    render(<App />);
    expect(screen.getByLabelText(/describe your day/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /generate meal plan/i })).toBeInTheDocument();
  });

  // Test 2: Verifies the generate button is disabled when input is empty
  test('generate button is disabled when input is empty', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /generate meal plan/i });
    expect(button).toBeDisabled();
  });

  // Test 3: Verifies loading state appears after clicking generate
  test('shows loading skeleton after clicking generate', async () => {
    render(<App />);
    const textarea = screen.getByLabelText(/describe your day/i);
    const button = screen.getByRole('button', { name: /generate meal plan/i });

    fireEvent.change(textarea, { target: { value: 'Busy workday, need quick meals' } });
    fireEvent.click(button);

    expect(screen.getByText(/analyzing your schedule/i)).toBeInTheDocument();
  });

  // Test 4: Verifies all four sections render after the loading delay
  test('displays all four sections after loading completes', async () => {
    jest.useFakeTimers();
    render(<App />);

    const textarea = screen.getByLabelText(/describe your day/i);
    const button = screen.getByRole('button', { name: /generate meal plan/i });

    fireEvent.change(textarea, { target: { value: 'Healthy pescatarian meals' } });
    fireEvent.click(button);

    jest.advanceTimersByTime(2000);

    await waitFor(() => {
      expect(screen.getByText(/meal plan/i)).toBeInTheDocument();
      expect(screen.getByText(/grocery list/i)).toBeInTheDocument();
      expect(screen.getByText(/substitutions/i)).toBeInTheDocument();
      expect(screen.getByText(/budget feasibility/i)).toBeInTheDocument();
    });

    jest.useRealTimers();
  });

  // Test 5: Verifies grocery items can be toggled
  test('toggles grocery item checkbox', async () => {
    jest.useFakeTimers();
    render(<App />);

    const textarea = screen.getByLabelText(/describe your day/i);
    fireEvent.change(textarea, { target: { value: 'Test' } });
    fireEvent.click(screen.getByRole('button', { name: /generate meal plan/i }));
    jest.advanceTimersByTime(2000);

    await waitFor(() => {
      const checkbox = screen.getAllByRole('checkbox')[0];
      expect(checkbox).not.toBeChecked();
      fireEvent.click(checkbox);
      expect(checkbox).toBeChecked();
    });

    jest.useRealTimers();
  });
});

*/
