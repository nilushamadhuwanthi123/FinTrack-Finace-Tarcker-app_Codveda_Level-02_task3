import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ONBOARDING_STEPS } from './onboardingContent.js';
import OnboardingProgress from './OnboardingProgress.jsx';
import OnboardingIllustration from './OnboardingIllustration.jsx';
import { writeStorage, STORAGE_KEYS } from '../../utils/storage.js';

// Each transition name maps to a distinct set of framer-motion variants.
// Direction (1 = forward, -1 = backward) flips slide directions naturally.
function getVariants(transitionName, direction) {
  switch (transitionName) {
    case 'fadeScale':
      return {
        initial: { opacity: 0, scale: 0.92 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 1.04 },
      };
    case 'slideLeft':
      return {
        initial: { opacity: 0, x: direction > 0 ? 60 : -60 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: direction > 0 ? -60 : 60 },
      };
    case 'progressReveal':
      return {
        initial: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        animate: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
        exit: { opacity: 0, clipPath: 'inset(0 0 0 100%)' },
      };
    case 'cardZoom':
      return {
        initial: { opacity: 0, scale: 0.8, y: 24 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.85, y: -16 },
      };
    case 'fadeUp':
      return {
        initial: { opacity: 0, y: 36 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -24 },
      };
    case 'finalScale':
      return {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 1.06 },
      };
    default:
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      };
  }
}

export default function Onboarding({ onComplete }) {
  const [[stepIndex, direction], setStepState] = useState([0, 1]);
  const total = ONBOARDING_STEPS.length;
  const step = ONBOARDING_STEPS[stepIndex];
  const isFirst = stepIndex === 0;

  function goTo(index, dir) {
    setStepState([Math.max(0, Math.min(total - 1, index)), dir]);
  }

  function handleNext() {
    if (step.isFinal) {
      finish();
      return;
    }
    goTo(stepIndex + 1, 1);
  }

  function handleBack() {
    goTo(stepIndex - 1, -1);
  }

  function finish() {
    writeStorage(STORAGE_KEYS.ONBOARDING_DONE, true);
    onComplete();
  }

  const variants = getVariants(step.transition, direction);

  return (
    <div className="min-h-screen w-full flex flex-col growth-grid bg-[var(--color-bg-light)] dark:bg-[var(--color-bg-dark)]">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <OnboardingProgress step={stepIndex} total={total} />
          </div>

          <div className="min-h-[420px] flex flex-col">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step.id}
                initial={variants.initial}
                animate={variants.animate}
                exit={variants.exit}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 flex flex-col items-center text-center"
              >
                <OnboardingIllustration name={step.illustration} />
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 }}
                  className="text-xs font-medium tracking-wide uppercase text-emerald-500 mt-6 mb-3"
                >
                  {step.eyebrow}
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-display text-2xl sm:text-3xl font-bold mb-3 text-balance"
                >
                  {step.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28 }}
                  className="text-slate-500 dark:text-slate-400 max-w-sm"
                >
                  {step.body}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-8 gap-3">
            {!isFirst ? (
              <button
                onClick={handleBack}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
              >
                <ArrowLeft size={16} /> Back
              </button>
            ) : (
              <button
                onClick={finish}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                Skip
              </button>
            )}

            <motion.button
              whileTap={{ scale: 0.96 }}
              whileHover={{ scale: 1.02 }}
              onClick={handleNext}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-violet-500 text-white font-medium shadow-lg shadow-emerald-500/20"
            >
              {step.isFinal ? 'Start Managing My Money' : 'Next'}
              {!step.isFinal && <ArrowRight size={16} />}
            </motion.button>
          </div>

          {!isFirst && !step.isFinal && (
            <div className="flex justify-center mt-4">
              <button
                onClick={finish}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
              >
                Skip onboarding
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
