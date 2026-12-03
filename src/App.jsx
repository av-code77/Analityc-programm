import React, { act, useRef, useState } from "react";
import Header from "./components/Header";
import AddDialog from "./components/AddDialog";
import initialGoals from "./data/InnitialGoals";
import StaticCard from "./components/StaticCard";
import GoalTab from "./components/GoalTab";
import GoalList from "./components/GoalList";

const App = () => {
  const [goal, setGoal] = useState(initialGoals);

  const addDialog = useRef(null);
  const openAddDialog = () => {
    addDialog.current?.showModal();
  };
  const handleAddGoal = (newGoal) => {
    setGoal((prev) => [...prev, newGoal]);
  };

  const resetAll = () => {
    setGoal((prev) => prev.map((el) => ({ ...el, current: 0 })));
  };

  const resetGoalCard = (id) => {
    setGoal((prev) =>
      prev.map((el) => (el.id === id ? { ...el, current: 0 } : el)),
    );
  };

  const deleteGoal = (id) => {
    setGoal((prev) => prev.filter((el) => el.id !== id));
  };

  const incrementGoal = (id) => {
    setGoal((prev) =>
      prev.map((el) =>
        el.id === id
          ? { ...el, current: Math.min(el.target, el.current + 1) }
          : el,
      ),
    );
  };

  const decrementGoal = (id) => {
    setGoal((prev) =>
      prev.map((el) =>
        el.id === id ? { ...el, current: Math.max(0, el.current - 1) } : el,
      ),
    );
  };

  const completedGoal = (id) => {
    setGoal((prev) =>
      prev.map((el) => (el.id === id ? { ...el, current: el.target } : el)),
    );
  };

  const dailyGoal = goal.filter((el) => el.type === "daily");

  const dailyTotal = dailyGoal.length;
  const dailyDone = dailyGoal.filter((el) => el.current >= el.target).length;
  const dailyGoalText = `${dailyDone}/${dailyTotal}`;

  const weeklyGoals = goal.filter((el) => el.type === "weekly");

  const weeklyDone = weeklyGoals.filter((el) => el.current >= el.target).length;
  const weeklyTotal = weeklyGoals.length;
  const weeklyText = `${weeklyDone}/${weeklyTotal}`;

  const totalDone = goal.filter((el) => el.current >= el.target).length;
  const totalGoalPercent = goal.length
    ? Math.round((totalDone / goal.length) * 100)
    : 0;

  const [activeTab, setActiveTab] = useState("daily");
  const filteredGoal = goal.filter((el) => el.type === activeTab);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-8 px-4 py-8">
        <Header openAddDialog={openAddDialog} resetAll={resetAll} />
        <AddDialog addDialog={addDialog} onAdd={handleAddGoal} />

        <StaticCard
          dailyTotalGoals={dailyGoalText}
          weeklyTotalGoals={weeklyText}
          totalPercent={totalGoalPercent}
        />

        <GoalTab
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          dailyTotal={dailyTotal}
          weeklyTotal={weeklyTotal}
        />

        <GoalList
          filteredGoal={filteredGoal}
          resetGoalCard={resetGoalCard}
          deleteGoal={deleteGoal}
          incrementGoal={incrementGoal}
          decrementGoal={decrementGoal}
          completedGoal={completedGoal}
        />
      </div>
    </div>
  );
};

export default App;
