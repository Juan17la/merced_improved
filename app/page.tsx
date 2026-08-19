export default function Home() {

  const somos = ["Heladeria", "Pasteleria", "Restaurante"]

  return (
    <div className="flex flex-col flex-1 w-full h-full bg-zinc-50 font-sans">
      <header
        id="header"
        className="fixed w-full bg-zinc-100 flex items-center justify-between py-4 px-8"
      >
        <div className="w-18 object-cover">
          <a href="https://lamerced.com.co" title="La Merced" rel="home">
            <img
              src="https://lamerced.com.co/wp-content/uploads/2018/07/Log5.png"
              alt="La Merced"
              className="w-full h-full"
            />
          </a>
        </div>

        <div className="w-3/7 h-full px-4 py-3">
          <nav className="flex items-center justify-end gap-6 h-full text-black">
            <a className="text-sm font-semibold hover:font-bold hover:text-black/45" href="">Inicio</a>
            <a className="text-sm font-semibold hover:font-bold hover:text-black/45" href="">Servicios</a>
            <a className="text-sm font-semibold hover:font-bold hover:text-black/45" href="">Fotos</a>
            <a className="text-sm font-semibold hover:font-bold hover:text-black/45" href="">Hechos</a>
            <a className="text-sm font-semibold hover:font-bold hover:text-black/45" href="">Contacto</a>
            <a className="text-sm font-semibold hover:font-bold hover:text-black/45" href="">Carta</a>
          </nav>
        </div>
      </header>

      <main>

        <section id="inicio" className="w-full h-screen bg-red-600 px-8 py-4">

          <h1 className="font-bold text-white text-2xl">Somos Heladeria</h1>

          Carrusel de fotos a la izquierda con un boton abajo que ofrezca la carta, otra section con todos los servicios que la merced proporciona, el numero de diferentes opciones +78 diferentes platos, y por categoria, footer con los locales, las redes sociales de contactos y el copyright 
        </section>
      </main>
    </div>
  );
}
