import { useState } from 'react';
import FilterBar from '../../components/FilterBar';
import PropertyCard from '../../components/PropertyCard';
import { fetchProperties, Property } from '../../lib/api';

export default function SalesPage({ initial }: { initial: Property[] }) {
  const [items, setItems] = useState(initial);
  return (
    <main className="container-page py-8 space-y-4">
      <h1 className="text-3xl font-bold">Ventas</h1>
      <FilterBar onSubmit={async (filters) => setItems((await fetchProperties({ ...filters, category: 'venta' })).data || [])} />
      <div className="grid md:grid-cols-3 gap-4">{items.map((item) => <PropertyCard key={item.id} property={item} />)}</div>
    </main>
  );
}

export async function getServerSideProps() {
  const initial = await fetchProperties({ category: 'venta', pageSize: 12 }).then((x) => x.data || []).catch(() => []);
  return { props: { initial } };
}
