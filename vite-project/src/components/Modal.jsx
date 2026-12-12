
import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "medium",
  showClose = true,
  closeOnOverlay = true,
  className = "",
  footer
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const sizes = {
    small: "cc-modal-small",
    medium: "cc-modal-medium",
    large: "cc-modal-large",
    full: "cc-modal-full"
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cc-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (
              closeOnOverlay &&
              event.target === event.currentTarget
            ) {
              onClose?.();
            }
          }}
        >
          <motion.div
            className={[
              "cc-modal",
              sizes[size] || sizes.medium,
              className
            ].join(" ")}
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{
              duration: 0.22,
              ease: "easeOut"
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cc-modal-title"
          >
            {/* HEADER */}
            <div className="cc-modal-header">
              <div>
                {title && (
                  <h2 id="cc-modal-title">
                    {title}
                  </h2>
                )}

                {description && (
                  <p>{description}</p>
                )}
              </div>

              {showClose && (
                <button
                  type="button"
                  className="cc-modal-close"
                  onClick={onClose}
                  aria-label="Close modal"
                >
                  <X size={21} />
                </button>
              )}
            </div>

            {/* BODY */}
            <div className="cc-modal-body">
              {children}
            </div>

            {/* FOOTER */}
            {footer && (
              <div className="cc-modal-footer">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
