import { GetServerSideProps } from 'next';
import ImageGallery from '../../components/ImageGallery';
import PropertyCard from '../../components/PropertyCard';
import { AvailabilityForm, VisitForm } from '../../components/forms';
import { fetchPropertyBySlug } from '../../lib/api';

export default function PropertyDetail({ property }: { property: any }) {
  if (!property) return <main className="container-page py-8">No encontrado</main>;
  return (
    <main className="container-page py-8 space-y-6">
      <h1 className="text-3xl font-bold">{property.title}</h1>
      <ImageGallery images={property.images || []} />
      <p>{property.description}</p>
      <section className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded">
          <h3 className="font-semibold">Características</h3>
          <ul><li>Área: {property.area_m2} m2</li><li>Habitaciones: {property.bedrooms}</li><li>Baños: {property.bathrooms}</li></ul>
        </div>
        <div className="bg-white p-4 rounded">
          <h3 className="font-semibold">Ubicación</h3>
          <iframe className="w-full h-64" src={`https://maps.google.com/maps?q=${encodeURIComponent(property.location)}&z=15&output=embed`} />
        </div>
      </section>
      {property.category === 'venta' ? <VisitForm propertyId={property.id} /> : null}
      {property.category === 'larga' ? <AvailabilityForm propertyId={property.id} /> : null}
      <section>
        <h2 className="text-2xl font-semibold">Propiedades similares</h2>
        <div className="grid md:grid-cols-4 gap-4 mt-3">{(property.similar_properties || []).map((x: any) => <PropertyCard key={x.id} property={x} />)}</div>
      </section>
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const slug = String(ctx.params?.slug || '');
  const property = await fetchPropertyBySlug(slug).catch(() => null);
  if (!property) return { notFound: true };
  return { props: { property } };
};
