import React, { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal";

export default function NewProject({ onAdd, onCancel }) {
  const title = useRef();
  const description = useRef();
  const dueDate = useRef();

  const modal = useRef();

  function handleSave() {
    const entredTitle = title.current.value;
    const entredDescription = description.current.value;
    const entredDueDate = dueDate.current.value;

    if (
      entredDescription.trim() === "" ||
      entredDueDate.trim() === "" ||
      entredTitle.trim() === ""
    ) {
      modal.current.open();
      return;
    }
    // validation ...
    onAdd({
      title: entredTitle,
      description: entredDescription,
      dueDate: entredDueDate,
    });
  }

  return (
    <>
      <Modal ref={modal} btnCaption={"Close"}>
        <h2 className="text-xl font-bold text-stone-600 my-4 ">
          Invalid Input
        </h2>
        <p className="text-stone-500 mb-4">
          Oops... looks like you forgat some inputs
        </p>
        <p className="text-stone-500 mb-4">
          Please make sure you provide a valid value for every input field.
        </p>
      </Modal>
      <div className="w-[34rem] mt-16 ">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              onClick={onCancel}
              className="text-stone-800 hover:text-stone-950"
            >
              cancel
            </button>
          </li>
          <li>
            <button
              onClick={handleSave}
              className="bg-stone-800 text-stone-50 transition-colors hover:bg-stone-950 px-6 py-2 rounded-md"
            >
              save
            </button>
          </li>
        </menu>
        <div>
          <Input label={"Title"} ref={title} />
          <Input isTextarea label={"Description"} ref={description} />
          <Input label={"Due Time"} type={"date"} ref={dueDate} />
        </div>
      </div>
    </>
  );
}
