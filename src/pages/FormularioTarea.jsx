import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTareasStore } from '../store/useTareasStore';
import { useForm } from '../hooks/useForm';
import Button from '../atoms/Button';

const FormularioTarea = () => {
  const navigate = useNavigate();
  const agregarTarea = useTareasStore(state => state.agregarTarea);

  const validarFormulario = (valores) => {
    const errores = {};
    if (!valores.nombre || valores.nombre.trim() === '') {
      errores.nombre = 'El nombre de la tarea es obligatorio.';
    }
    return errores;
  };

  const { values, errors, handleChange, handleSubmit, reset } = useForm(
    { nombre: '', descripcion: '' },
    validarFormulario
  );

  const alEnviarConExito = (valoresFormulario) => {
    agregarTarea({
      nombre: valoresFormulario.nombre,
      descripcion: valoresFormulario.descripcion
    });
    
    reset();
    navigate('/tareas');
  };

  return (
    <div className="max-w-lg mx-auto bg-white border border-slate-200 p-6 rounded-2xl shadow-sm mt-6">
      <h2 className="text-xl font-bold text-slate-800 mb-1">Nueva Tarea de Equipo</h2>
      <p className="text-sm text-slate-500 mb-6">Completa los campos para asignar la actividad al backlog.</p>

      <form onSubmit={handleSubmit(alEnviarConExito)} className="space-y-4">
        {/* Campo para elNombre */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="nombre" className="text-sm font-medium text-slate-700">
            Nombre de la tarea <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={values.nombre}
            onChange={handleChange}
            placeholder="Ej: Implementar login"
            className={`px-3.5 py-2 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
              errors.nombre 
                ? 'border-rose-300 focus:ring-rose-500 bg-rose-50/30' 
                : 'border-slate-200 focus:ring-indigo-500'
            }`}
          />
          {/* Mensaje de error en texto rojo*/}
          {errors.nombre && (
            <p className="text-xs text-rose-600 font-medium">{errors.nombre}</p>
          )}
        </div>

        {/* Campo para la Descripción */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="descripcion" className="text-sm font-medium text-slate-700">
            Descripción (Opcional)
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            rows="3"
            value={values.descripcion}
            onChange={handleChange}
            placeholder="Ej: JWT + refresh tokens"
            className="px-3.5 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
          />
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={() => navigate('/tareas')}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary">
            Guardar Tarea
          </Button>
        </div>
      </form>
    </div>
  );
};

export default FormularioTarea;