import { useEffect, useRef } from "react";
import Icon from "./Icon";

/** Small confirmation dialog. Closes with the button, the Escape key, or a click outside. */
export default function SuccessPopup({ message, onClose }: { message: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="popup-backdrop" onClick={onClose}>
      <div className="popup" role="dialog" aria-modal="true" aria-label={message} onClick={(e) => e.stopPropagation()}>
        <div className="popup-icon">
          <Icon name="check" size={26} />
        </div>
        <p>{message}</p>
        <button ref={closeRef} className="btn btn-primary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
