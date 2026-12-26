// Thông báo nhanh (toast) dùng chung
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const UICtx = createContext(null);
export const useUI = () => useContext(UICtx);

export function UIProvider({ children }) {
  const [msg, setMsg] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef();
  const toast = useCallback(text => {
    setMsg(text); setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 3200);
  }, []);
  return (
    <UICtx.Provider value={{ toast }}>
      {children}
      <div className={`toast${show ? ' show' : ''}`} role="status" aria-live="polite">{msg}</div>
    </UICtx.Provider>
  );
}

export function useTitle(title) {
  useEffect(() => { document.title = `${title} | Tuyến AI`; }, [title]);
}
