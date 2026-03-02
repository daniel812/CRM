import Timeline from '../../components/Timeline';
import FAQAccordion from '../../components/FAQAccordion';

export default function AboutPage() {
  return (
    <main className="container-page py-10 space-y-8">
      <section>
        <h1 className="text-3xl font-bold">Historia y misión</h1>
        <Timeline />
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Equipo</h2>
        <p>Un equipo especializado en inversión, ventas y gestión de estadías.</p>
      </section>
      <FAQAccordion />
    </main>
  );
}
