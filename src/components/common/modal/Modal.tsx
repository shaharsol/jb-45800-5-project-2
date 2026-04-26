import { type PropsWithChildren, useEffect } from "react";
import { createPortal } from "react-dom";
import "./Modal.css";
import Button from "../button/Button";


type ButtonConfig = {
    text: string;
    onClick: () => void;
};

type Props = {
    open: boolean;
    title?: string;
    primaryButton: ButtonConfig;
    secondaryButton?: ButtonConfig;
};

export default function Modal({ open, title, primaryButton, secondaryButton, children }: PropsWithChildren<Props>) {
    useEffect(() => {
        if (open) document.body.classList.add("modal-open");
        else document.body.classList.remove("modal-open");
    }, [open]);

    if (!open) return null;

    return createPortal(
        <div className="overlay" >
            <div className="modal">
                <div className="modal-header">
                    {title && <h2>{title}</h2>}
                </div>
                <div className="modal-body">
                    {children}
                </div>
                <div className="modal-footer">
                    <Button label={primaryButton.text} css="btn-OK" onClick={primaryButton.onClick} />
                    {secondaryButton && <Button label={secondaryButton.text} css="btn-Close" onClick={secondaryButton.onClick} />}
                </div>
            </div>
        </div>,
        document.body
    );
}