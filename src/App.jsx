import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';

const AdminPage = lazy(() => import('./pages/AdminPage'));

function AdminFallback() {
  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-white font-mono">
      <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4" />
      <p className="text-xs tracking-widest text-white/60 uppercase">Loading CMS...</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/ohmynulls.control"
        element={
          <Suspense fallback={<AdminFallback />}>
            <AdminPage />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
