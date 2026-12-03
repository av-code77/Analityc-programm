import { Calendar, Circle } from "lucide-react";
import React from "react";

const tabs = [
  { id: "daily", label: "Daily Goals", Icon: Circle },
  { id: "weekly", label: "Weekly Goals", Icon: Calendar },
];

const GoalTab = ({ activeTab, setActiveTab, dailyTotal, weeklyTotal }) => {
  const counts = { daily: dailyTotal, weekly: weeklyTotal };
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab);

  return (
    <div className="relative grid grid-cols-2 rounded-xl bg-slate-100 p-1.5">
      {/* Скользящий белый фон */}
      <span
        aria-hidden="true"
        className="absolute inset-y-1.5 left-1.5 w-[calc((100%-12px)/2)] rounded-lg bg-white shadow-sm transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />

      {tabs.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`relative z-10 flex cursor-pointer items-center justify-center gap-2 rounded-lg py-3 text-sm font-medium transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-blue-100 focus-visible:outline-none sm:text-base ${
              isActive
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Icon className="size-5" />
            {label} ({counts[id]})
          </button>
        );
      })}
    </div>
  );
};

export default GoalTab;
