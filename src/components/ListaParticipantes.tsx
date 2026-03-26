import type { Participante } from '../types';

interface ListaProps {
  participantes: Participante[];
  onEliminar: (id: number) => void;
}

export const ListaParticipantes = ({ participantes, onEliminar }: ListaProps) => {
  const getColorNivel = (nivel: string) => {
    switch (nivel) {
      case 'Principiante': return 'bg-green-100';
      case 'Intermedio': return 'bg-yellow-100';
      case 'Avanzado': return 'bg-red-100';
      default: return 'bg-white';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {participantes.map((p) => (
        <div key={p.id} className={`shadow rounded p-4 hover:shadow-lg transition ${getColorNivel(p.nivel)}`}>
          <h3 className="font-bold text-lg">{p.nombre}</h3>
          <p className="text-gray-600 mb-2">{p.pais}</p>
          <p><strong>Modalidad:</strong> {p.modalidad}</p>
          <p><strong>Nivel:</strong> {p.nivel}</p>
          <p className="mt-2 text-sm text-gray-700">
            {p.tecnologias.join(' - ')}
          </p>
          <button 
            onClick={() => onEliminar(p.id)}
            className="mt-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
};