
import React from "react";
import GoalCard from "./GoalCard";

const GoalList = ({
  filteredGoal,
  resetGoalCard,
  deleteGoal,
  incrementGoal,
  decrementGoal,
  completedGoal,
}) => {
  return (
    <section className="flex flex-col gap-4">

      {filteredGoal.map((el) => (
        <GoalCard
          goal={el}
          key={el.id}
          completedGoal={completedGoal}
          decrementGoal={decrementGoal}
          deleteGoal={deleteGoal}
          incrementGoal={incrementGoal}
          resetGoalCard={resetGoalCard}
        />
      ))}

    </section>
  );
};

export default GoalList;
