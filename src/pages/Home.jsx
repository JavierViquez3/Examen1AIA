import { Link } from 'react-router-dom';
import octopusLogo from '../assets/images/octopus.webp';
import backgroundImg from '../assets/images/background.webp';
import heroImg from '../assets/images/HomePrincipal.webp';

function Home() {
  return (
    <div className="min-h-screen bg-background text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-background px-4 py-2 flex items-center justify-between gap-8">
        <nav className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <img src={octopusLogo} alt="Octopus logo" className="w-10 h-10 rounded-md" />
            <h2 className="text-xl font-bold">Octopus</h2>
          </div>
        </nav>

        <nav className="flex items-center gap-4">
          <a href="#Inicio" className="text-white/90 hover:text-primary transition-colors font-medium">Inicio</a>
          <a href="#Caracteristicas" className="text-white/90 hover:text-primary transition-colors font-medium">Características</a>
          <a href="#Planes" className="text-white/90 hover:text-primary transition-colors font-medium">Planes</a>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-hover transition-all hover:outline hover:outline-2 hover:outline-white hover:outline-offset-2"
          >
            Iniciar Sesión
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-secondary text-[#1A1022] text-sm font-bold hover:bg-secondary-hover transition-all hover:outline hover:outline-2 hover:outline-white hover:outline-offset-2"
          >
            Registrarse
          </Link>
        </div>
      </header>

      <main className="flex flex-col gap-8">
        {/* Hero Section */}
        <section className="relative min-h-[600px] text-center flex flex-col justify-center items-center px-4 py-12">
          <img
            src={backgroundImg}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-[center_45%] -z-10"
            style={{ maskImage: 'linear-gradient(to bottom, rgba(26,16,34,1) 5%, rgba(26,16,34,0) 80%)' }}
          />

          <h1 id="Inicio" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Organiza y protege tus correos en un solo lugar
          </h1>
          <p className="max-w-3xl text-white/90 mb-8">
            <strong>Octopus</strong> unifica y asegura tus correos de Gmail y Outlook,
            para que puedas centrarte en lo que realmente importa.
          </p>

          <img
            src={heroImg}
            alt="Descripción de la imagen"
            className="w-full max-w-md md:max-w-2xl lg:max-w-4xl h-auto my-6 block rounded-xl shadow-2xl relative z-10"
          />

          <div className="flex gap-3 justify-center flex-wrap mt-6">
            <Link
              to="/login"
              className="px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-hover transition-all"
            >
              Iniciar Sesión
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 rounded-lg bg-secondary text-[#1A1022] font-semibold hover:bg-secondary-hover transition-all"
            >
              Registrarse
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 bg-background pt-8">
          <header className="flex flex-col items-center text-center gap-0.5">
            <h2 id="Caracteristicas" className="text-3xl font-bold mb-4">
              Todo lo que necesitas, en un solo lugar
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto opacity-90">
              Desde la unificación de cuentas hasta la detección de phishing, MailGuard
              te ofrece las herramientas para tomar el control de tu bandeja de entrada.
            </p>
          </header>

          <footer className="max-w-7xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Feature Card 1 */}
            <article className="bg-card p-8 mb-4 rounded-lg shadow-md">
              <svg className="text-secondary-2 bg-primary-light/25 w-16 h-16 rounded-full p-4 inline-block mb-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 19h-7a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v5.5" />
                <path d="M19 16v6" />
                <path d="M22 19l-3 3l-3 -3" />
                <path d="M3 7l9 6l9 -6" />
              </svg>
              <h3 className="font-semibold mb-1">Unificación de Cuentas</h3>
              <p className="text-white/70">
                Conecta y gestiona correos de diferentes provedores en una sola bandeja de entrada.
              </p>
            </article>

            {/* Feature Card 2 */}
            <article className="bg-card p-8 mb-4 rounded-lg shadow-md">
              <svg className="text-secondary-2 bg-primary-light/25 w-16 h-16 rounded-full p-4 inline-block mb-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16.52 7h-10.52a2 2 0 0 0 -2 2v6a2 2 0 0 0 2 2h10.52a1 1 0 0 0 .78 -.375l3.7 -4.625l-3.7 -4.625a1 1 0 0 0 -.78 -.375" />
              </svg>
              <h3 className="font-semibold mb-1">Clasificación Automática</h3>
              <p className="text-white/70">
                Nuestra lA organiza tus correos en categorias inteligentes para que no te pierdas nada.
              </p>
            </article>

            {/* Feature Card 3 */}
            <article className="bg-card p-8 mb-4 rounded-lg shadow-md">
              <svg className="text-secondary-2 bg-primary-light/25 w-16 h-16 rounded-full p-4 inline-block mb-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 21a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3c.539 1.832 .627 3.747 .283 5.588" />
                <path d="M18 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                <path d="M20.2 20.2l1.8 1.8" />
              </svg>
              <h3 className="font-semibold mb-1">Detector de Phishing</h3>
              <p className="text-white/70">
                Detecta el phishing y entiende por qué un correo es sospechoso con explicaciones claras.
              </p>
            </article>
          </footer>
        </section>

        {/* Plans Section */}
        <section className="px-4 pb-8">
          <header className="flex flex-col items-center text-center gap-0.5">
            <h2 id="Planes" className="text-3xl font-bold mb-4">Planes y Precios</h2>
            <p className="text-white/90">Elige el plan que mejor se adapte a tus necesidades. Comienza gratis.</p>
          </header>
          <footer className="max-w-3xl mx-auto mt-4">
            <article>
              <p className="text-white/70">Nuestros planes de precios se añadirán aquí pronto.</p>
            </article>
          </footer>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-white/10 text-center py-4">
        <small className="text-white/70 text-sm">&copy; 2025 Octopus. Todos los derechos reservados.</small>
      </footer>
    </div>
  );
}

export default Home;
