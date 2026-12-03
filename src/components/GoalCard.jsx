
import React from "react";
import { GOAL_ICONS } from "../data/goalIcons";
import { Check, RotateCcw, Trash } from "lucide-react";

const GoalCard = ({
  goal,
  resetGoalCard,
  deleteGoal,
  incrementGoal,
  decrementGoal,
  completedGoal,
}) => {
  const iconData = GOAL_ICONS[goal.icon] || GOAL_ICONS.Target;
  const Icon = iconData.Icon;
  const color = iconData.color;

  const percent =
    goal.target > 0
      ? Math.min((goal.current / goal.target) * 100, 100)
      : 0;

  const isCompleted = percent === 100;

  const progressColor =
    percent === 100
      ? "bg-emerald-500"
      : percent >= 50
        ? "bg-blue-500"
        : "bg-orange-500";

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      <div className="flex items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <div
            className={`${color} flex h-12 w-12 items-center justify-center rounded-xl`}
          >
            <Icon className="text-white" size={22} />
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {goal.title}
            </h3>

            <div className="flex flex-wrap items-center gap-2">

              <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold capitalize text-gray-600">
                {goal.type}
              </span>

              <p className="text-sm font-medium text-gray-400">
                {`${goal.current}/${goal.target} ${goal.unit ? goal.unit : ""}`}
              </p>

            </div>
          </div>

        </div>

        <div className="flex items-center gap-2">

          <button
            className="rounded-lg shrink-0 p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            onClick={() => resetGoalCard(goal.id)}
            aria-label="Reset goal"
          >
            <RotateCcw size={18} />
          </button>

          <button
            className="rounded-lg p-2 text-gray-400  shrink-0 transition hover:bg-red-50 hover:text-red-500"
            onClick={() => deleteGoal(goal.id)}
            aria-label="Delete goal"
          >
            <Trash size={18} />
          </button>

        </div>

      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${progressColor}`}
          style={{ width: `${percent}%` }}
        ></div>
      </div>

      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-2">

          <button
            onClick={() => decrementGoal(goal.id)}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={goal.current === 0}
          >
            -1
          </button>

          <button
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={goal.current >= goal.target}
            onClick={() => incrementGoal(goal.id)}
          >
            +1
          </button>

        </div>

        <button
          className={`flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-white transition-all duration-300 ${
            isCompleted
              ? "cursor-default bg-gray-400"
              : "bg-blue-600 hover:bg-blue-700 active:scale-95"
          }`}
          onClick={() => completedGoal(goal.id)}
        >
          {isCompleted ? (
            <>
              Completed
              <Check
                size={18}
                className="animate-pulse"
              />
            </>
          ) : (
            "Complete"
          )}
        </button>

      </div>

    </div>
  );
};

export default GoalCard;
