import React from "react";
import Buttone from "./Buttone";

export default function NoProjectSelected({ onStartAddProject }) {
  return (
    <div className="mt-24 text-center w-2/3">
      <img
        src="logo.png"
        alt="An empty task list"
        className="size-16 object-contain mx-auto"
      />
      <h2 className="text-xl font-bold text-stone-500 my-4 ">
        No Project Selected
      </h2>
      <p className="text-stone-400 mb-4">
        Select a Project or get started with a new one
      </p>
      <p className="mt-4">
        <Buttone onClick={onStartAddProject}>Create New Project</Buttone>
      </p>
    </div>
  );
}
