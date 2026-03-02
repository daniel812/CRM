import PropertyCard from '../../components/PropertyCard';
import { fetchProperties, Property } from '../../lib/api';

export default function LongStaysPage({ items }: { items: Property[] }) {
  return <main className="container-page py-8"><h1 className="text-3xl font-bold mb-4">Estadías largas</h1><div className="grid md:grid-cols-3 gap-4">{items.map((x) => <PropertyCard key={x.id} property={x} />)}</div></main>;
}

export async function getServerSideProps() {
  const items = await fetchProperties({ category: 'larga' }).then((x) => x.data || []).catch(() => []);
  return { props: { items } };
}
