interface Props {
  onSubmit: (filters: Record<string, string>) => void;
}

const FilterBar = ({ onSubmit }: Props) => (
  <form
    className="bg-white p-4 rounded-md shadow flex flex-wrap gap-2"
    onSubmit={(e) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      onSubmit(Object.fromEntries(data.entries()) as Record<string, string>);
    }}
  >
    <input name="minPrice" className="border p-2" placeholder="Precio min" />
    <input name="maxPrice" className="border p-2" placeholder="Precio max" />
    <input name="minArea" className="border p-2" placeholder="Área min" />
    <select name="sortBy" className="border p-2"><option value="created_at">Recientes</option><option value="price">Precio</option></select>
    <button className="bg-brand-500 text-white px-4">Filtrar</button>
  </form>
);

export default FilterBar;
