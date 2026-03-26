interface FiltrosProps {
  filtroNombre: string;
  setFiltroNombre: (valor: string) => void;
  filtroModalidad: string;
  setFiltroModalidad: (valor: string) => void;
  filtroNivel: string;
  setFiltroNivel: (valor: string) => void;
}

export const Filtros = ({
  filtroNombre,
  setFiltroNombre,
  filtroModalidad,
  setFiltroModalidad,
  filtroNivel,
  setFiltroNivel
}: FiltrosProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <input
        type="text"
        placeholder="Buscar..."
        value={filtroNombre}
        onChange={(e) => setFiltroNombre(e.target.value)}
        className="border p-2 rounded"
      />
      <select
        value={filtroModalidad}
        onChange={(e) => setFiltroModalidad(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="Todas">Todas</option>
        <option value="Presencial">Presencial</option>
        <option value="Virtual">Virtual</option>
        <option value="Híbrido">Híbrido</option>
      </select>
      <select
        value={filtroNivel}
        onChange={(e) => setFiltroNivel(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="Todos">Todos</option>
        <option value="Principiante">Principiante</option>
        <option value="Intermedio">Intermedio</option>
        <option value="Avanzado">Avanzado</option>
      </select>
    </div>
  );
};