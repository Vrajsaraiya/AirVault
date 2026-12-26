import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import Button from "./Button";

const sizes = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

function Modal({
  open = false,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  closeOnBackdropClick = true,
  showCloseButton = true,
  className = "",
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function handleClose() {
    onClose?.();
  }

  function handleCancel(event) {
    event.preventDefault();
    handleClose();
  }

  function handleBackdropClick(event) {
    if (closeOnBackdropClick && event.target === dialogRef.current) {
      handleClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClose={handleClose}
      onClick={handleBackdropClick}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      aria-label={!title ? "Dialog" : undefined}
      className={[
        "fixed inset-0 m-auto w-[calc(100%-2rem)]",
        sizes[size] || sizes.md,
        "max-h-[85vh] overflow-hidden rounded-xl border border-slate-200",
        "bg-white p-0 text-brand-navy shadow-2xl",
        "backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm",
        "open:animate-in open:fade-in open:zoom-in-95",
        className,
      ].join(" ")}
    >
      {/* Modal header */}
      {(title || showCloseButton) && (
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            {title && (
              <h2 id={titleId} className="text-lg font-bold text-brand-navy">
                {title}
              </h2>
            )}

            {description && (
              <p id={descriptionId} className="mt-1 text-sm text-slate-500">
                {description}
              </p>
            )}
          </div>

          {showCloseButton && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleClose}
              aria-label="Close dialog"
              className="shrink-0 border-0 px-2"
            >
              <X size={19} />
            </Button>
          )}
        </div>
      )}

      {/* Modal body */}
      <div className="max-h-[60vh] overflow-y-auto px-6 py-6">{children}</div>

      {/* Optional footer */}
      {footer && (
        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          {footer}
        </div>
      )}
    </dialog>
  );
}

export default Modal;
