import { useState, useEffect } from 'react';
import { Formulario } from './components/Formulario';
import { ListaParticipantes } from './components/ListaParticipantes';
import { Filtros } from './components/Filtros';
import type { Participante } from './types';

function App() {
  const [participantes, setParticipantes] = useState<Participante[]>(() => {
    const guardados = localStorage.getItem('participantes');
    return guardados ? JSON.parse(guardados) : [];
  });

  const [filtroNombre, setFiltroNombre] = useState('');
  const [filtroModalidad, setFiltroModalidad] = useState('Todas');
  const [filtroNivel, setFiltroNivel] = useState('Todos');

  useEffect(() => {
    localStorage.setItem('participantes', JSON.stringify(participantes));
  }, [participantes]);

  const agregarParticipante = (nuevo: Participante) => {
    setParticipantes([...participantes, nuevo]);
  };

  const eliminarParticipante = (id: number) => {
    setParticipantes(participantes.filter(p => p.id !== id));
  };

  const participantesFiltrados = participantes.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(filtroNombre.toLowerCase());
    const coincideModalidad = filtroModalidad === 'Todas' || p.modalidad === filtroModalidad;
    const coincideNivel = filtroNivel === 'Todos' || p.nivel === filtroNivel;
    
    return coincideNombre && coincideModalidad && coincideNivel;
  });

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6 bg-green-500 text-white py-4 rounded shadow">
        Registro de Participantes
      </h1>

      <p className="font-semibold mb-6">
        Participantes registrados: {participantes.length}
      </p>

      <div className="mb-8">
        <Formulario onAgregar={agregarParticipante} />
      </div>

      <hr className="my-8" />

      <Filtros 
        filtroNombre={filtroNombre}
        setFiltroNombre={setFiltroNombre}
        filtroModalidad={filtroModalidad}
        setFiltroModalidad={setFiltroModalidad}
        filtroNivel={filtroNivel}
        setFiltroNivel={setFiltroNivel}
      />

      <ListaParticipantes 
        participantes={participantesFiltrados} 
        onEliminar={eliminarParticipante} 
      />
    </div>
  );
}

export default App;