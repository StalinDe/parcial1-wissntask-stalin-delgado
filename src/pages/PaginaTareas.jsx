import React from 'react';
import { useNavigate } from 'react-router-dom';
import ListaTareas from '../organisms/ListaTareas';
import Button from '../atoms/Button';

const PaginaTareas = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 p-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Tablero de Actividades</h2>
          <p className="text-sm text-slate-500">Monitorea, filtra y gestiona el flujo de trabajo del equipo.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/tareas/nueva')}>
          + Agregar Tarea
        </Button>
      </div>

      {/* Render del organismo que contiene los filtros y lee del store */}
      <ListaTareas />
    </div>
  );
};

export default PaginaTareas;