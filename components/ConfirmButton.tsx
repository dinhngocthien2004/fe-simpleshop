"use client";

export function ConfirmButton({ message, onConfirm, children, className }: { message: string; onConfirm: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      className={className || "btn-secondary"}
      onClick={() => {
        if (window.confirm(message)) onConfirm();
      }}
    >
      {children}
    </button>
  );
}
