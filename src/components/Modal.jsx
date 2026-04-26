import { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
import Buttone from "./Buttone";

export default forwardRef(function Modal({ children, btnCaption }, ref) {
  const dialog = useRef();

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
    <dialog
      ref={dialog}
      className="backdrop:bg-stone-900/90 p-4 w-full  max-w-[40rem] rounded-md shadow-md"
    >
      {children}
      <form className="mt-4 text-right" method="dialog">
        <Buttone>{btnCaption}</Buttone>
      </form>
    </dialog>,
    document.getElementById("modal-root"),
  );
});
