import { type PropsWithChildren, useEffect } from "react";
import { createPortal } from "react-dom";
import "./Modal.css";

type Props = {
    open: boolean;
    onClose?: () => void;
};

export default function Modal({ open, onClose, children, }: PropsWithChildren<Props>) {
    useEffect(() => {
        if (open) document.body.classList.add("modal-open");
        else document.body.classList.remove("modal-open");
    }, [open]);

    if (!open) return null;

    return createPortal(
        <div className="overlay" >
            <div className="modal">
                {children}
            </div>
        </div>,
        document.body
    );
}