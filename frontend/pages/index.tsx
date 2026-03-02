import { GetServerSideProps } from 'next';
import HeroSection from '../components/HeroSection';
import PropertyCard from '../components/PropertyCard';
import { fetchProperties, Property } from '../lib/api';

export default function Home({ featured }: { featured: Property[] }) {
  return (
    <main>
      <HeroSection />
      <section className="container-page py-10">
        <h2 className="text-2xl font-semibold mb-4">Propiedades destacadas</h2>
        <div className="grid md:grid-cols-3 gap-4">{featured.map((item) => <PropertyCard key={item.id} property={item} />)}</div>
      </section>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const featured = await fetchProperties({ featured: true, pageSize: 6 }).then((x) => x.data || []).catch(() => []);
  return { props: { featured } };
};
