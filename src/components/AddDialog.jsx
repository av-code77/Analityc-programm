import React, { useRef, useState } from "react";
import IconPicker from "./IconPicker";

const fieldClass =
  "w-full min-w-0 rounded-2xl border border-gray-200 bg-white px-3 py-3 text-base text-slate-900 placeholder:text-gray-400 transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:outline-none";

const AddDialog = ({ addDialog, onAdd }) => {
  const [icon, setIcon] = useState("Target");
  const addFormRef = useRef(null);
  const closeAddDialog = () => {
    addDialog.current?.close();
    setIcon("Target");

    addFormRef.current?.reset();
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    let values = Object.fromEntries(new FormData(e.target));

    if (Object.values(values).some((el) => !el.trim())) return;

    let newGoal = {
      id: crypto.randomUUID(),
      ...values,
      title: values.title.trim(),
      target: Number(values.target),
      current: 0,
      unit: values.unit.trim(),
      icon,
    };

    onAdd(newGoal);
    closeAddDialog();
  };

  return (
    <dialog
      ref={addDialog}
      aria-labelledby="add-dialog-title"
      className="m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[440px] translate-y-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 opacity-0 shadow-[0_20px_40px_-12px_rgba(15,23,42,0.25)] transition-[opacity,translate,overlay,display] [transition-behavior:allow-discrete] duration-200 ease-out backdrop:bg-[rgba(15,23,42,0.5)] backdrop:backdrop-blur-[3px] backdrop:transition-[background,backdrop-filter] backdrop:duration-200 open:translate-y-0 open:opacity-100 sm:p-7 [&[open]]:starting:translate-y-1 [&[open]]:starting:opacity-0"
    >
      <form
        ref={addFormRef}
        className="relative flex flex-col gap-4"
        onSubmit={handleAddGoal}
      >
        <button
          type="button"
          onClick={closeAddDialog}
          aria-label="Close dialog"
          className="absolute top-0 right-0 grid size-9 cursor-pointer place-content-center rounded-[10px] bg-zinc-100 text-xl leading-none text-zinc-700 transition-colors hover:bg-zinc-200 focus-visible:ring-4 focus-visible:ring-blue-100 focus-visible:outline-none"
        >
          &times;
        </button>

        <h2
          id="add-dialog-title"
          className="mb-1 pr-12 text-xl font-bold tracking-[-0.3px] text-slate-900 sm:text-[22px]"
        >
          New Goal
        </h2>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            required
            placeholder="Goal title..."
            className={fieldClass}
            name="title"
          />
          <select name="type" className={`${fieldClass} cursor-pointer`}>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="number"
              defaultValue="1"
              min="1"
              className={fieldClass}
              required
              name="target"
            />
            <input
              name="unit"
              type="text"
              list="unit-options"
              className={fieldClass}
              placeholder="unit (hours...)"
            />
            <datalist id="unit-options">
              <option value="hours" />
              <option value="documents" />
              <option value="tasks" />
              <option value="videos" />
            </datalist>
          </div>
          <IconPicker value={icon} onChange={setIcon} />
        </div>

        <div className="mt-2 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={closeAddDialog}
            className="h-[42px] w-full cursor-pointer rounded-[10px] border border-slate-200 bg-white px-[22px] text-sm font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 focus-visible:ring-4 focus-visible:ring-slate-100 focus-visible:outline-none active:scale-[0.97] sm:w-auto"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="h-[42px] w-full cursor-pointer rounded-[10px] border border-blue-500 bg-blue-500 px-[22px] text-sm font-semibold text-white transition-all hover:border-blue-600 hover:bg-blue-600 focus-visible:ring-4 focus-visible:ring-blue-200 focus-visible:outline-none active:scale-[0.97] sm:w-auto"
          >
            Save
          </button>
        </div>
      </form>
    </dialog>
  );
};

export default AddDialog;
