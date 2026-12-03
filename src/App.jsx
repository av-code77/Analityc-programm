import React, { useRef, useState } from "react";
import Header from "./components/Header";
import { Calendar, Flame, TrendingUp } from "lucide-react";
import AddDialog from "./components/AddDialog";
import IconPicker from "./components/IconPicker";
import initialGoals from "./data/InnitialGoals";

const App = () => {
  const [goal, setGoal] = useState(initialGoals);

  const addDialog = useRef(null);
  const openAddDialog = () => {
    addDialog.current?.showModal();
  };
  const handleAddGoal = (newGoal) => {
    setGoal((prev) => [...prev, newGoal]);
  };


  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-8 px-4 py-8">
        <Header openAddDialog={openAddDialog} />
        <AddDialog addDialog={addDialog} onAdd={handleAddGoal} />
      </div>
    </div>
  );
};

export default App;
