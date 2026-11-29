"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AmazonExperience from "../AmazonExperience";
import HydroExperience from "../HydroExperience";

const components = { amazon: AmazonExperience, hydrow: HydroExperience };

const views = [
  { id: "overview", label: "Overview" },
  { id: "journey", label: "Full story" },
];

// The Amazon and Hydrow stories have two views of their own: a one-page overview and the full journey.
export default function WorkStory({ component, title }) {
  const router = useRouter();
  const [view, setView] = useState("overview");
  const Component = components[component];

  useEffect(() => {
    if (window.location.hash === "#full-story") setView("journey");
  }, []);

  const show = (id) => {
    setView(id);
    window.history.replaceState(null, "", id === "journey" ? "#full-story" : window.location.pathname);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <div role="tablist" aria-label={`${title} views`} className="inline-flex rounded-full bg-surface p-1">
        {views.map((v) => (
          <button
            key={v.id}
            role="tab"
            type="button"
            aria-selected={view === v.id}
            onClick={() => show(v.id)}
            className={`min-h-[40px] rounded-full px-4 text-[14px] font-semibold transition-colors ${
              view === v.id ? "bg-card text-ink shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="card mt-6 p-5 sm:p-8 [&_h2]:tracking-[-0.02em] [&_h3]:tracking-[-0.02em]">
        <Component mode={view} onBack={() => router.push("/stories")} onJourney={() => show("journey")} />
      </div>
    </>
  );
}
