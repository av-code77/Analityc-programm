import React from "react";
import Header from "./components/Header";
import { Calendar, Flame, TrendingUp } from "lucide-react";
import StaticCard from "./components/StatCard";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-8 px-4 py-8">
        <Header />
      </div>
    </div>
  );
};

export default App;
