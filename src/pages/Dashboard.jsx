import React from 'react';
import { Link } from 'react-router-dom';
import { useTareasStore } from '../store/useTareasStore';

const Dashboard = () => {
  const tareas = useTareasStore(state => state.tareas);
  const pendientes = tareas.filter(t => t.estado === 'pendiente').length;
  const completadas = tareas.filter(t => t.estado === 'hecha').length;

  return (
    <div className="space-y-6 p-4">
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white rounded-2xl p-6 shadow-md">
        <h2 className="text-2xl font-bold mb-1">Panel de Control General</h2>
        <p className="text-indigo-100 text-sm max-w-xl">
          Gestiona las actividades asignadas de tu equipo mediante arquitectura limpia en capas y Atomic Design.
        </p>
      </div>

      {/* Tarjetas de Métricas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Total de Tareas</span>
            <span className="text-3xl font-bold text-slate-800 font-mono">{tareas.length}</span>
          </div>
          <Link to="/tareas" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 mt-4 inline-block">
            Ver todas →
          </Link>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Por Hacer</span>
            <span className="text-3xl font-bold text-amber-600 font-mono">{pendientes}</span>
          </div>
          <Link to="/tareas" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 mt-4 inline-block">
            Filtrar pendientes →
          </Link>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Completadas</span>
            <span className="text-3xl font-bold text-emerald-600 font-mono">{completadas}</span>
          </div>
          <Link to="/tareas" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 mt-4 inline-block">
            Filtrar hechas →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;