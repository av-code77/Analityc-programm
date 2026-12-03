import React from "react";
import staticObj from "../data/staticData";

const StaticCard = ({ dailyTotalGoals, weeklyTotalGoals, totalPercent }) => {
  const values = {
    daily: dailyTotalGoals,
    weekly: weeklyTotalGoals,
    overall: totalPercent + "%",
  };
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {staticObj.map((el) => {
        const Icon = el.icon;
        return (
          <div
            key={el.id}
            className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
          >
            <div
              className={`flex size-14 shrink-0 items-center justify-center rounded-xl ${el.bgColor}`}
            >
              <Icon className="size-7 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-3xl font-bold text-black sm:text-4xl">
                {values[el.id]}
              </h1>
              <p className="truncate text-base text-gray-500 sm:text-lg">
                {el.title}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default StaticCard;
