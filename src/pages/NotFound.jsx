import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="p-12 text-center">
      <h2 className="text-4xl font-bold text-red-500 mb-2">404</h2>
      <p className="text-lg text-slate-600 mb-4">La página que buscas no existe.</p>
      <Link to="/" className="inline-block px-4 py-2 bg-indigo-600 text-white font-medium rounded shadow hover:bg-indigo-700 transition">
        Volver al Dashboard
      </Link>
    </div>
  );
};

export default NotFound;