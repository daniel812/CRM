import { OwnerRequestForm } from '../../components/forms';

export default function RegisterPropertyPage() {
  return (
    <main className="container-page py-8 space-y-4">
      <h1 className="text-3xl font-bold">Registra tu inmueble</h1>
      <p>Comparte la información de tu propiedad para vender o rentar.</p>
      <OwnerRequestForm />
    </main>
  );
}
