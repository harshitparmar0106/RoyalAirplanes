import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useDialog } from '../../hooks/useDialog';

export default function Drawer({ title, onClose, children, side = 'right', className = '' }) {
  const panelRef = useRef(null);
  useDialog(panelRef, onClose);
  const position = side === 'left' ? 'left-0' : 'right-0';
  const animation = side === 'left' ? 'animate-fade-in' : 'animate-fade-in';

  return createPortal(
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className={`absolute inset-y-0 ${position} flex w-full max-w-md flex-col border-line bg-canvas shadow-2xl ${animation} ${className}`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-5">
          <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="rounded-full border border-line bg-surface p-2 text-ink hover:bg-surface-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
