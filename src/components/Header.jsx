import { Target, RotateCcw, Plus } from "lucide-react";

const Header = ({ openAddDialog ,resetAll}) => {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <Target className="h-9 w-9 text-blue-600" />
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">
            Study Goals
          </h1>
        </div>
        <p className="mt-2 text-lg text-gray-500">
          Set targets and track your learning progress
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={resetAll} className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-base font-medium text-black transition hover:bg-gray-50">
          <RotateCcw className="h-5 w-5" />
          Reset All
        </button>
        <button
          onClick={openAddDialog}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-base font-medium text-white transition hover:bg-blue-700"
        >
          <Plus className="h-5 w-5" />
          New Goal
        </button>
      </div>
    </header>
  );
};

export default Header;
