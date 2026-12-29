import { useState, useEffect } from 'react';

export function useServerHealth() {
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('error'));
  }, []);

  return { status };
}
