import { useEffect, useState } from 'react';

export function useToast() {
  const [msg, setMsg] = useState('');
  const [type, setType] = useState('info');
  const [vis, setVis] = useState(false);

  const show = (m, t = 'info', ms = 2000) => {
    setMsg(m);
    setType(t);
    setVis(true);
    window.clearTimeout((show).__t);
    (show).__t = window.setTimeout(() => setVis(false), ms);
  };

  const Toast = () =>
    vis ? (
      <div
        className={
          "fixed bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded shadow " +
          (type === 'error' ? 'bg-red-600 text-white' : 'bg-gray-900 text-white')
        }
      >
        {msg}
      </div>
    ) : null;

  return { show, Toast };
}
