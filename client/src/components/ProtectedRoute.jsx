import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { api } from '../api.js';

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState('checking'); // checking | authed | anon

  useEffect(() => {
    api
      .me()
      .then(() => setStatus('authed'))
      .catch(() => setStatus('anon'));
  }, []);

  if (status === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface text-on-surface-variant font-body-md">
        Checking session…
      </div>
    );
  }

  if (status === 'anon') {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}
