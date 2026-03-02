import { useState } from 'react';

export default function ShortStaysPage() {
  const [query, setQuery] = useState('');
  return (
    <main className="container-page py-8 space-y-4">
      <h1 className="text-3xl font-bold">Estadías cortas</h1>
      <form className="grid md:grid-cols-4 gap-2" onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); setQuery(new URLSearchParams(d as any).toString()); }}>
        <input name="check_in" type="date" className="border p-2" />
        <input name="check_out" type="date" className="border p-2" />
        <input name="guests" type="number" className="border p-2" placeholder="Huéspedes" />
        <button className="bg-brand-500 text-white">Buscar</button>
      </form>
      <iframe className="w-full h-[500px] bg-white" src={`https://standout.hostify.club/${query ? `?${query}` : ''}`} />
    </main>
  );
}
