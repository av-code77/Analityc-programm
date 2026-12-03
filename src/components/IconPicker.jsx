import React from "react";
import { GOAL_ICONS } from "../data/goalIcons";

const IconPicker = ({ value, onChange }) => {
  return (
    <div className="flex  flex-wrap gap-3">
      {Object.entries(GOAL_ICONS).map(([key, { Icon, color }]) => {
        const isActive = value === key;

        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl transition duration-200 hover:scale-110 hover:opacity-100 active:scale-95 ${color} ${
              isActive ? "scale-110 opacity-100 ring-4 ring-blue-200" : "opacity-50"
            }`}
          >
            <Icon className="h-6 w-6 text-white" />
          </button>
        );
      })}
    </div>
  );
};

export default IconPicker;