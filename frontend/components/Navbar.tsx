import Link from 'next/link';

const Navbar = () => (
  <header className="bg-white border-b sticky top-0 z-40">
    <nav className="container-page h-16 flex items-center justify-between">
      <Link href="/" className="font-bold">Standout CRM</Link>
      <div className="flex gap-4 text-sm">
        <Link href="/ventas">Ventas</Link>
        <Link href="/estadias-largas">Estadías largas</Link>
        <Link href="/estadias-cortas">Estadías cortas</Link>
        <Link href="/projects">Proyectos</Link>
      </div>
    </nav>
  </header>
);

export default Navbar;
