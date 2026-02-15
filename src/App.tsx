import { useState } from "react";
import { cn } from "./utils/cn";

interface Question {
  id: number;
  text: string;
  category: "physical" | "emotional" | "spiritual";
}

const questions: Question[] = [
  {
    id: 1,
    text: "When you make sujood, your shoulders stay clenched near your ears. Your jaw is tight. You're bracing—like you're waiting to be struck, not held.",
    category: "physical",
  },
  {
    id: 2,
    text: "Your dua doesn't feel like a conversation. It feels like pleading before a judge. You're not asking for mercy—you're begging not to be destroyed.",
    category: "emotional",
  },
  {
    id: 3,
    text: "When you read Quran, your eyes skip over verses about Ar-Rahman's love and lock onto every warning, every punishment, every threat—as if you're scanning for evidence that confirms what you already believe: He's angry with you.",
    category: "spiritual",
  },
  {
    id: 4,
    text: "You've felt genuine relief when salah is over. Not peace. Relief. Like you survived an interrogation.",
    category: "emotional",
  },
  {
    id: 5,
    text: "When something good happens, you don't trust it. A part of you whispers: 'This is a test. The punishment is coming. Don't get comfortable.'",
    category: "spiritual",
  },
  {
    id: 6,
    text: "Your chest feels tight, hollow, or pressurized during prayer. Sometimes you hold your breath without realizing it—as if exhaling fully would make you too vulnerable.",
    category: "physical",
  },
  {
    id: 7,
    text: "You've sabotaged a relationship, an opportunity, or your own success—because deep down, you believe you don't deserve good things. Unworthy people don't get to keep love.",
    category: "emotional",
  },
  {
    id: 8,
    text: "When you hear 'Allah sees everything,' your first instinct is fear, not comfort. Being seen feels like being surveilled, not being witnessed with love.",
    category: "spiritual",
  },
  {
    id: 9,
    text: "You've performed extra prayers, extra fasts, extra dhikr—not from love, but from a frantic need to 'be enough.' To outrun the punishment you're sure is coming.",
    category: "spiritual",
  },
  {
    id: 10,
    text: "Your body goes into subtle fight-or-flight during certain Names of Allah. 'Al-Jabbar' (The Compeller), 'Al-Qahhar' (The Subduer) make your heart race. But 'Al-Wadud' (The Most Loving)? You can't feel it. It's just words.",
    category: "physical",
  },
];

export function App() {
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());
  const [showResults, setShowResults] = useState(false);
  const [showExercise, setShowExercise] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"idle" | "inhale" | "hold" | "exhale">("idle");
  const [breathCount, setBreathCount] = useState(0);

  const score = checkedItems.size;

  const toggleItem = (id: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
  };

  const handleShowResults = () => {
    setShowResults(true);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const startBreathingExercise = () => {
    setShowExercise(true);
    setBreathCount(0);
    runBreathCycle(0);
  };

  const runBreathCycle = (count: number) => {
    if (count >= 3) {
      setBreathPhase("idle");
      return;
    }

    setBreathPhase("inhale");
    setTimeout(() => {
      setBreathPhase("hold");
      setTimeout(() => {
        setBreathPhase("exhale");
        setTimeout(() => {
          setBreathCount(count + 1);
          runBreathCycle(count + 1);
        }, 6000);
      }, 4000);
    }, 4000);
  };

  const getDiagnosis = () => {
    if (score >= 7) {
      return {
        level: "severe",
        title: "Your Nervous System Has Hijacked Your Faith",
        description:
          "You are not a bad Muslim. Read that again. You are a traumatized human being whose biology has been screaming 'DANGER' for so long that it has painted Allah with the same brush it uses for every threat it has ever known. Your childhood. Your wounds. Your survival patterns. They have all built a false god in your nervous system—an angry, watching, waiting-to-punish deity that has nothing to do with Ar-Rahman.",
      };
    } else if (score >= 4) {
      return {
        level: "moderate",
        title: "You Are Worshipping from a Wounded Place",
        description:
          "Your relationship with Allah has become contaminated by your body's survival mechanisms. You know, intellectually, that He is The Most Merciful. But your nervous system doesn't believe it. It's still bracing for impact. Still waiting for the other shoe to drop. Still projecting the unsafe people from your past onto The Source of All Safety.",
      };
    } else {
      return {
        level: "mild",
        title: "There Are Cracks—But You Can Heal",
        description:
          "You show some signs of a dysregulated attachment to the Divine, but you haven't fully lost access to His mercy. The pathway is still there. It just needs clearing. The exercises below will help you restore what stress and fear have tried to take from you.",
      };
    }
  };

  const diagnosis = getDiagnosis();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-amber-900/20 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 py-12 md:py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(217,_171,_87,_0.3),_transparent_70%)]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-amber-500/80">
            From The Love Monger
          </p>
          <h1 className="mb-6 font-serif text-3xl font-bold leading-tight tracking-tight text-amber-50 md:text-5xl">
            The Divine Attachment Diagnostic
          </h1>
          <p className="mx-auto max-w-2xl text-lg italic text-slate-400 md:text-xl">
            "Are You Worshipping the Idol of an Angry God?"
          </p>
          <div className="mx-auto mt-8 max-w-xl rounded-lg border border-amber-800/30 bg-amber-950/20 p-4">
            <p className="text-sm leading-relaxed text-amber-200/80">
              <span className="font-semibold text-amber-300">Hadith Qudsi:</span> "I am to My
              servant as he expects Me to be."
            </p>
            <p className="mt-2 text-xs text-slate-400">— Sahih Bukhari & Muslim</p>
          </div>
        </div>
      </header>

      {/* Introduction */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 md:p-8">
          <p className="mb-4 leading-relaxed text-slate-300">
            This is not another spirituality quiz. This is a{" "}
            <span className="font-semibold text-amber-300">diagnostic mirror</span>.
          </p>
          <p className="mb-4 leading-relaxed text-slate-300">
            If your nervous system is stuck in chronic Fight or Flight—from childhood wounds, from
            toxic relationships, from a world that never felt safe—then you physically{" "}
            <em>cannot</em> feel Ar-Rahman. Your biology is blocking Him.
          </p>
          <p className="leading-relaxed text-slate-300">
            You've built an idol in your nervous system. An Angry God. A Watching Punisher. A deity
            made of your trauma, not of Truth.
          </p>
          <p className="mt-6 text-lg font-medium text-amber-400">
            Let's find out if this is you.
          </p>
        </div>
      </section>

      {/* Section 1: The Symptom Checklist */}
      <section className="mx-auto max-w-3xl px-6 py-8">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full bg-amber-900/30 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-400">
            Section 1
          </span>
          <h2 className="mt-4 font-serif text-2xl font-bold text-amber-50 md:text-3xl">
            The Mirror
          </h2>
          <p className="mt-2 text-slate-400">Check every statement that makes your body tighten.</p>
        </div>

        <div className="space-y-4">
          {questions.map((q) => (
            <button
              key={q.id}
              onClick={() => toggleItem(q.id)}
              className={cn(
                "group w-full rounded-lg border p-5 text-left transition-all duration-300",
                checkedItems.has(q.id)
                  ? "border-amber-600/50 bg-amber-950/40 shadow-lg shadow-amber-900/20"
                  : "border-slate-700/50 bg-slate-900/30 hover:border-slate-600 hover:bg-slate-800/50"
              )}
            >
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    "mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border-2 transition-all duration-300",
                    checkedItems.has(q.id)
                      ? "border-amber-500 bg-amber-500"
                      : "border-slate-600 group-hover:border-slate-500"
                  )}
                >
                  {checkedItems.has(q.id) && (
                    <svg
                      className="h-4 w-4 text-slate-950"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <p
                  className={cn(
                    "leading-relaxed transition-colors duration-300",
                    checkedItems.has(q.id) ? "text-amber-100" : "text-slate-300"
                  )}
                >
                  {q.text}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="mb-4 text-4xl font-bold text-amber-400">
            {score} <span className="text-lg text-slate-500">/ 10</span>
          </div>
          <button
            onClick={handleShowResults}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 px-8 py-4 font-semibold text-white shadow-lg shadow-amber-900/30 transition-all duration-300 hover:from-amber-500 hover:to-amber-600 hover:shadow-xl hover:shadow-amber-900/40"
          >
            Reveal My Diagnosis
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

      {/* Section 2: The Diagnosis */}
      {showResults && (
        <section id="results" className="mx-auto max-w-3xl px-6 py-12">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full bg-amber-900/30 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-400">
              Section 2
            </span>
            <h2 className="mt-4 font-serif text-2xl font-bold text-amber-50 md:text-3xl">
              The Diagnosis
            </h2>
          </div>

          <div
            className={cn(
              "rounded-xl border p-8 md:p-10",
              diagnosis.level === "severe"
                ? "border-red-800/50 bg-gradient-to-b from-red-950/30 to-slate-900/50"
                : diagnosis.level === "moderate"
                  ? "border-amber-800/50 bg-gradient-to-b from-amber-950/30 to-slate-900/50"
                  : "border-emerald-800/50 bg-gradient-to-b from-emerald-950/30 to-slate-900/50"
            )}
          >
            <div className="mb-6 text-center">
              <span
                className={cn(
                  "text-6xl font-bold",
                  diagnosis.level === "severe"
                    ? "text-red-400"
                    : diagnosis.level === "moderate"
                      ? "text-amber-400"
                      : "text-emerald-400"
                )}
              >
                {score}/10
              </span>
            </div>

            <h3
              className={cn(
                "mb-6 text-center font-serif text-xl font-bold md:text-2xl",
                diagnosis.level === "severe"
                  ? "text-red-300"
                  : diagnosis.level === "moderate"
                    ? "text-amber-300"
                    : "text-emerald-300"
              )}
            >
              {diagnosis.title}
            </h3>

            <p className="mb-6 leading-relaxed text-slate-300">{diagnosis.description}</p>

            <div className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-6">
              <p className="mb-4 font-semibold text-amber-200">Here is the brutal truth:</p>
              <p className="mb-4 leading-relaxed text-slate-300">
                Your "spiritual crisis" is actually a{" "}
                <span className="font-semibold text-amber-300">nervous system crisis</span>.
              </p>
              <p className="mb-4 leading-relaxed text-slate-300">
                The tightness in your chest during prayer? That's your vagus nerve. The inability
                to feel loved by Allah? That's your amygdala. The constant dread? That's cortisol,
                not qadr.
              </p>
              <p className="leading-relaxed text-slate-300">
                You didn't lose your faith. Your{" "}
                <span className="font-semibold text-amber-300">body</span> hijacked it. And what
                the body breaks, the body can heal.
              </p>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  setShowExercise(true);
                  setTimeout(() => {
                    document.getElementById("antidote")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 px-8 py-4 font-semibold text-white shadow-lg shadow-emerald-900/30 transition-all duration-300 hover:from-emerald-500 hover:to-emerald-600"
              >
                Give Me The Antidote
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Section 3: The Somatic Antidote */}
      {showExercise && (
        <section id="antidote" className="mx-auto max-w-3xl px-6 py-12 pb-24">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full bg-emerald-900/30 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Section 3
            </span>
            <h2 className="mt-4 font-serif text-2xl font-bold text-amber-50 md:text-3xl">
              The Somatic Antidote
            </h2>
            <p className="mt-2 text-slate-400">The 60-Second Nervous System Reset for the Prayer Mat</p>
          </div>

          <div className="rounded-xl border border-emerald-800/30 bg-gradient-to-b from-emerald-950/20 to-slate-900/50 p-8 md:p-10">
            <h3 className="mb-6 text-center font-serif text-xl font-semibold text-emerald-300">
              "The Sujood of Safety" — A Vagal Toning Exercise
            </h3>

            <div className="mb-8 space-y-4 text-slate-300">
              <p className="leading-relaxed">
                <span className="font-bold text-emerald-400">Before your next salah</span>—or right
                now, wherever you are—you're going to{" "}
                <em>physically teach your body</em> that Allah is safe.
              </p>

              <div className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-5">
                <p className="mb-3 font-semibold text-amber-300">Step 1: Position</p>
                <p className="leading-relaxed">
                  Go into sujood position. If you can't, simply place your hand on your heart. Close
                  your eyes.
                </p>
              </div>

              <div className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-5">
                <p className="mb-3 font-semibold text-amber-300">Step 2: The Breath of Ar-Rahman</p>
                <p className="leading-relaxed mb-3">
                  Breathe in through your nose for <strong>4 seconds</strong>. As you inhale,
                  silently say: <em className="text-emerald-300">"Ar... Rahman..."</em>
                </p>
                <p className="leading-relaxed mb-3">
                  Hold for <strong>4 seconds</strong>. Feel the breath filling your chest where the
                  tightness lives.
                </p>
                <p className="leading-relaxed">
                  Exhale slowly through your mouth for <strong>6 seconds</strong>—longer than the
                  inhale. As you release, silently say:{" "}
                  <em className="text-emerald-300">"...is holding me."</em>
                </p>
              </div>

              <div className="rounded-lg border border-slate-700/50 bg-slate-900/50 p-5">
                <p className="mb-3 font-semibold text-amber-300">Step 3: The Reset</p>
                <p className="leading-relaxed">
                  Repeat 3 times. On the final exhale, let your shoulders drop. Unclench your jaw.
                  Release your forehead into the ground or your hand deeper into your chest.
                </p>
              </div>
            </div>

            <div className="mb-8 rounded-lg border border-amber-800/30 bg-amber-950/20 p-5">
              <p className="text-center leading-relaxed text-amber-200">
                <strong>Why this works:</strong> The extended exhale activates your parasympathetic
                nervous system. You are literally <em>signaling safety</em> to your vagus nerve.
                You are telling your body: "The threat is over. We can rest now. We are held."
              </p>
            </div>

            {/* Interactive Breathing Guide */}
            <div className="text-center">
              {breathPhase === "idle" ? (
                <button
                  onClick={startBreathingExercise}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-4 font-semibold text-white shadow-lg shadow-emerald-900/30 transition-all duration-300 hover:from-emerald-500 hover:to-teal-500"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
                  </svg>
                  Start Guided Breathing (60 seconds)
                </button>
              ) : (
                <div className="space-y-6">
                  <div
                    className={cn(
                      "mx-auto flex h-40 w-40 items-center justify-center rounded-full transition-all duration-1000",
                      breathPhase === "inhale"
                        ? "scale-125 bg-emerald-500/20 shadow-lg shadow-emerald-500/30"
                        : breathPhase === "hold"
                          ? "scale-125 bg-amber-500/20 shadow-lg shadow-amber-500/30"
                          : "scale-100 bg-blue-500/20 shadow-lg shadow-blue-500/30"
                    )}
                  >
                    <div className="text-center">
                      <p
                        className={cn(
                          "text-2xl font-bold",
                          breathPhase === "inhale"
                            ? "text-emerald-300"
                            : breathPhase === "hold"
                              ? "text-amber-300"
                              : "text-blue-300"
                        )}
                      >
                        {breathPhase === "inhale"
                          ? "INHALE"
                          : breathPhase === "hold"
                            ? "HOLD"
                            : "EXHALE"}
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        {breathPhase === "inhale"
                          ? '"Ar... Rahman..."'
                          : breathPhase === "hold"
                            ? "Feel the fullness"
                            : '"...is holding me."'}
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-400">
                    Breath {breathCount + 1} of 3
                  </p>
                </div>
              )}
            </div>

            {breathPhase === "idle" && breathCount === 3 && (
              <div className="mt-8 rounded-lg border border-emerald-700/50 bg-emerald-900/20 p-6 text-center">
                <p className="text-lg font-medium text-emerald-300">
                  ✓ You have completed the reset.
                </p>
                <p className="mt-2 text-slate-400">
                  Notice how your body feels now. This is the beginning of meeting Ar-Rahman—not in
                  your mind, but in your <em>nervous system</em>.
                </p>
              </div>
            )}
          </div>

          {/* Closing */}
          <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-center">
            <p className="mb-4 text-lg leading-relaxed text-slate-300">
              You are not broken. You are not a bad Muslim.
            </p>
            <p className="mb-6 text-lg leading-relaxed text-slate-300">
              You are a human being whose body learned that love was dangerous—and it applied that
              lesson to the Only One who has never stopped loving you.
            </p>
            <p className="font-serif text-xl font-semibold text-amber-300">
              Today, we begin to unlearn.
            </p>
            <p className="mt-8 text-sm text-slate-500">— The Love Monger</p>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        <p>© The Love Monger | Radical Empathy. Zero Spiritual Bypassing.</p>
      </footer>
    </div>
  );
}
