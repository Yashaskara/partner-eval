import { useState, useEffect, createContext, useContext, useCallback } from 'react';

const ToastCtx = createContext();

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  // action (optional): { label, onClick } — renders a button inside the toast, e.g. Undo.
  const show = useCallback((message, type = 'error', action = null) => {
    setToast({ message, type, action });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.action ? 8000 : 5000);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <ToastCtx.Provider value={show}>
      {children}
      {toast && (
        <div role="status" style={{
          position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          padding: '12px 24px', borderRadius: 8,
          background: toast.type === 'error' ? 'var(--color-flag)' : 'var(--color-accent)',
          color: '#fff', fontSize: 14, zIndex: 9999, maxWidth: '90vw',
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <span>{toast.message}</span>
          {toast.action && (
            <button
              onClick={() => { setToast(null); toast.action.onClick(); }}
              style={{
                background: 'transparent', border: '1px solid rgba(255,255,255,.7)', color: '#fff',
                borderRadius: 6, padding: '4px 12px', fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              {toast.action.label}
            </button>
          )}
        </div>
      )}
    </ToastCtx.Provider>
  );
}

export function useToast() {
  return useContext(ToastCtx);
}
