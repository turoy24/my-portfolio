"use client";

import { useRef } from "react";

type Props = { name: string; role?: string; features?: string[] };

export default function ProjectDetails({ name, role, features }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="mt-4 rounded-full border border-teal-500 px-4 py-2 text-sm" onClick={() => dialog.current?.showModal()}>
        View details
      </button>

      <dialog ref={dialog} className="m-auto w-[90vw] max-w-lg rounded-2xl border border-teal-700 bg-[#031c1b] p-6 text-slate-200 backdrop:bg-black/70">
        <h3 className="text-xl font-bold text-teal-400">{name}</h3>
        {role && <p className="mt-2">My role: {role}</p>}
        <ul className="mt-3 list-disc pl-5">
          {features?.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <button className="mt-5 rounded-full bg-teal-500 px-4 py-2 font-semibold text-black" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </dialog>
    </>
  );
}