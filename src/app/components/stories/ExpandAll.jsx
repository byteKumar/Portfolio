"use client";

import { useState } from "react";

// Opens or closes every answer in the questions list at once, for a quick read-through.
export default function ExpandAll({ targetId }) {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    const next = !open;
    document.querySelectorAll(`#${targetId} details`).forEach((d) => {
      d.open = next;
    });
    setOpen(next);
  };

  return (
    <button type="button" onClick={toggle} className="btn-secondary min-h-[40px] px-4 text-[14px]">
      {open ? "Hide all answers" : "Show all answers"}
    </button>
  );
}
