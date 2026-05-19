import React from 'react';

const DetalleTarea = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Detalle de la Tarea</h2>
      <p className="text-slate-600">Consumir los datos externos con useEffect.</p>
    </div>
  );
};

export default DetalleTarea;import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Button from '../atoms/Button';

const DetalleTarea = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [todoApi, setTodoApi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;
    setLoading(true);
    setError(null);

    const consultarApiExterna = async () => {
      try {
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
        
        if (!respuesta.ok) {
          throw new Error(`No se pudo encontrar el recurso con el ID: ${id}`);
        }

        const datos = await respuesta.json();

        if (activo) {
          setTodoApi(datos);
          setLoading(false);
        }
      } catch (err) {
        if (activo) {
          setError(err.message || 'Error de conexión con el servidor externo.');
          setLoading(false);
        }
      }
    };

    consultarApiExterna();

    return () => {
      activo = false;
    };
  }, [id]);

  return (
    <div className="max-w-2xl mx-auto mt-6">
      <div className="mb-4">
        <Button variant="secondary" onClick={() => navigate('/tareas')}>
          ← Volver al listado
        </Button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-2">
          Auditoría Externa (Mock API Data)
        </h3>
        
        <h2 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4">
          Verificación del Registro #{id}
        </h2>

        {/* Primer Estado: Cargando */}
        {loading && (
          <div className="text-center py-8 space-y-2">
            <span className="text-2xl inline-block animate-spin">⏳</span>
            <p className="text-slate-500 text-sm font-medium">Sincronizando información remota...</p>
          </div>
        )}

        {/* Segundo Estado: Error */}
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-center space-y-3">
            <p className="text-sm text-rose-700 font-semibold">{error}</p>
            <Button variant="danger" onClick={() => window.location.reload()}>
              Reintentar Operación
            </Button>
          </div>
        )}

        {/* Tercer Estado: Datos Correctos*/}
        {!loading && !error && todoApi && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm">
              <div>
                <span className="text-xs text-slate-400 block font-medium uppercase">ID del Usuario</span>
                <span className="font-mono text-slate-700 text-base">{todoApi.userId}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-medium uppercase">Estatus Remoto</span>
                <span className={`inline-block mt-1 font-semibold ${todoApi.completed ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {todoApi.completed ? '✓ Concluido en API' : '⏰ Pendiente en API'}
                </span>
              </div>
            </div>

            <div>
              <span className="text-xs text-slate-400 block font-medium uppercase mb-1">Título Técnico Original</span>
              <p className="p-3.5 bg-slate-900 text-slate-200 rounded-lg font-mono text-sm leading-relaxed">
                {todoApi.title}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetalleTarea;