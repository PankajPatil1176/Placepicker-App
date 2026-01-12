import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

function Modal({ open, children }) {
  const dialog = useRef();

  useEffect(() => {
    if (open) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [open]);                 //whenever open prop value changed this if else code will be executed.

  return createPortal(
    <dialog className="modal" ref={dialog}>
      {open? children : null}        
    </dialog>,                          //if open is true then only we show DeleteConfirmation component. 
    document.getElementById("modal")
  );
}

export default Modal;
