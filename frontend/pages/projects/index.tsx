import PropertyCard from '../../components/PropertyCard';
import { fetchProjects, Property } from '../../lib/api';

export default function ProjectsPage({ items }: { items: Property[] }) {
  return <main className="container-page py-8"><h1 className="text-3xl font-bold mb-4">Proyectos</h1><div className="grid md:grid-cols-3 gap-4">{items.map((x) => <PropertyCard key={x.id} property={x} />)}</div></main>;
}

export async function getServerSideProps() {
  const items = await fetchProjects({ category: 'proyecto' }).then((x) => x.data || []).catch(() => []);
  return { props: { items } };
}
