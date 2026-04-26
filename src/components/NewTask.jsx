import React, { useRef, useState } from "react";
import Modal from "./Modal";

export default function NewTask({ onAddTask }) {
  const [enterdTask, setEnterdTask] = useState("");
  const dialog = useRef();
  function handleChange(event) {
    setEnterdTask(event.target.value);
  }

  function handleClick() {
    if (enterdTask.trim() === "") {
      dialog.current.open();
      return;
    }
    onAddTask(enterdTask);
    setEnterdTask("");
  }

  return (
    <>
      <Modal dal ref={dialog} btnCaption={"Ok"}>
        <p className=" w-full"> Please feel All Fields</p>
      </Modal>
      <div className="flex items-center gap-4">
        <input
          value={enterdTask}
          onChange={handleChange}
          className="w-64 px-2 py-1 my-3 rounded-sm bg-stone-200"
          type="text"
        />
        <button
          onClick={handleClick}
          className="text-stone-400 hover:text-stone-950"
        >
          Add Task
        </button>
      </div>
    </>
  );
}
