// src/store/useTareasStore.js
import { create } from 'zustand';

export const useTareasStore = create((set, get) => ({
    
  tareas: [],
  filtroEstado: 'todas',

  agregarTarea: (nuevaTarea) => set((state) => ({
    tareas: [
      ...state.tareas, 
      { 
        ...nuevaTarea, 
        id: Date.now(), 
        estado: 'pendiente', 
        fecha: new Date().toLocaleDateString('es-EC') 
      }
    ]
  })),

  completarTarea: (id) => set((state) => ({
    tareas: state.tareas.map(tarea => 
      tarea.id === id ? { ...tarea, estado: 'hecha' } : tarea
    )
  })),

  eliminarTarea: (id) => set((state) => ({
    tareas: state.tareas.filter(tarea => tarea.id !== id)
  })),

  setFiltro: (filtro) => set({ filtroEstado: filtro }),

  getTareasFiltradas: () => {
    const { tareas, filtroEstado } = get();
    if (filtroEstado === 'todas') return tareas;
    return tareas.filter(tarea => tarea.estado === filtroEstado);
  }
}));