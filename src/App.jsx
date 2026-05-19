import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import PaginaTareas from './pages/PaginaTareas';
import FormularioTarea from './pages/FormularioTarea';
import DetalleTarea from './pages/DetalleTarea';
import NotFound from './pages/NotFound';

function App() {
  const navLinkClass = ({ isActive }) => 
    `px-4 py-2 rounded-md font-medium transition-colors ${
      isActive 
        ? 'bg-indigo-600 text-white shadow-sm' 
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar Superior */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-width-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-indigo-600 tracking-wide">WissenTask</h1>
          <nav className="flex space-x-2">
            <NavLink to="/" end className={navLinkClass}>Dashboard</NavLink>
            <NavLink to="/tareas" end className={navLinkClass}>Tareas</NavLink>
            <NavLink to="/tareas/nueva" className={navLinkClass}>Nueva Tarea</NavLink>
          </nav>
        </div>
      </header>

      {/* Contenedor Principal de Vistas */}
      <main className="max-w-7xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tareas" element={<PaginaTareas />} />
          <Route path="/tareas/nueva" element={<FormularioTarea />} />
          <Route path="/tareas/:id" element={<DetalleTarea />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;