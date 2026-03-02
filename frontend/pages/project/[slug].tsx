import { GetServerSideProps } from 'next';
import ImageGallery from '../../components/ImageGallery';
import { fetchProjectBySlug } from '../../lib/api';

export default function ProjectDetail({ project }: { project: any }) {
  if (!project) return <main className="container-page py-8">No encontrado</main>;
  return (
    <main className="container-page py-8 space-y-4">
      <h1 className="text-3xl font-bold">{project.title}</h1>
      {project.developer_logo ? <img src={project.developer_logo} alt="logo promotor" className="h-16" /> : null}
      <p>Fase: {project.phase}</p>
      <ImageGallery images={project.images || []} />
      <iframe className="w-full h-64" src={`https://maps.google.com/maps?q=${encodeURIComponent(project.location)}&z=15&output=embed`} />
    </main>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const slug = String(ctx.params?.slug || '');
  const project = await fetchProjectBySlug(slug).catch(() => null);
  if (!project) return { notFound: true };
  return { props: { project } };
};
