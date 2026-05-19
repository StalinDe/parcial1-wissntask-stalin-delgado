import React from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '../atoms/Badge';
import Button from '../atoms/Button';

const TareaItem = ({ tarea, onCompletar, onEliminar }) => {
  const navigate = useNavigate();
  const { id, nombre, descripcion, estado, fecha } = tarea;
  return (
    <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className={`font-semibold text-slate-800 truncate ${estado === 'hecha' ? 'line-through text-slate-400' : ''}`}>
            {nombre}
          </h4>
          <Badge estado={estado} />
        </div>
        {descripcion && <p className="text-sm text-slate-500 truncate mb-1">{descripcion}</p>}
        <span className="text-xs text-slate-400 font-mono">Creado: {fecha}</span>
      </div>
      <div className="flex items-center gap-2 self-end sm:self-auto">
        <Button variant="secondary" onClick={() => navigate(`/tareas/${id}`)}>Ver Detalle</Button>
        {estado === 'pendiente' && <Button variant="success" onClick={() => onCompletar(id)}>Completar</Button>}
        <Button variant="danger" onClick={() => onEliminar(id)}>Eliminar</Button>
      </div>
    </div>
  );
};
export default TareaItem;