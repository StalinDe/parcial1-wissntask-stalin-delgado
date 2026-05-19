import React from 'react';
import { useTareasStore } from '../store/useTareasStore';
import TareaItem from '../molecules/TareaItem';
import Button from '../atoms/Button';

const ListaTareas = () => {
  const filtroEstado = useTareasStore(state => state.filtroEstado);
  const setFiltro = useTareasStore(state => state.setFiltro);
  const completarTarea = useTareasStore(state => state.completarTarea);
  const eliminarTarea = useTareasStore(state => state.eliminarTarea);
  const getTareasFiltradas = useTareasStore(state => state.getTareasFiltradas);

  const tareasFiltradas = getTareasFiltradas();
  const filtros = [
    { clave: 'todas', texto: 'Todas las tareas' },
    { clave: 'pendiente', texto: 'Pendientes' },
    { clave: 'hecha', texto: 'Completadas' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex bg-slate-100 p-1 rounded-lg max-w-md gap-1">
        {filtros.map(f => (
          <button
            key={f.clave}
            onClick={() => setFiltro(f.clave)}
            className={`flex-1 text-center py-2 text-sm font-medium rounded-md transition-all ${
              filtroEstado === f.clave ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {f.texto}
          </button>
        ))}
      </div>
      {tareasFiltradas.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-white">
          <p className="text-slate-400 font-medium">No hay tareas que coincidan con este filtro.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {tareasFiltradas.map(tarea => (
            <TareaItem key={tarea.id} tarea={tarea} onCompletar={completarTarea} onEliminar={eliminarTarea} />
          ))}
        </div>
      )}
    </div>
  );
};
export default ListaTareas;