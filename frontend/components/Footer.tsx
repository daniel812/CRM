const Footer = () => (
  <footer className="mt-16 bg-slate-900 text-white py-10">
    <div className="container-page grid md:grid-cols-3 gap-4">
      <div>
        <h3 className="font-semibold">Newsletter</h3>
        <input className="mt-2 p-2 w-full text-black" placeholder="Tu correo" />
      </div>
      <div>
        <h3 className="font-semibold">Contacto</h3>
        <p>+57 300 000 0000</p>
      </div>
      <div>
        <h3 className="font-semibold">Legal</h3>
        <p>Términos y Privacidad</p>
      </div>
    </div>
  </footer>
);

export default Footer;
