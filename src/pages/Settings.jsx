import { useState } from 'react';
import { Link } from 'react-router-dom';
import octopusLogo from '../assets/images/octopus.webp';

function Settings() {
  const [phishingSensitivity, setPhishingSensitivity] = useState(1);
  const [privacyMode, setPrivacyMode] = useState(false);

  const getSensitivityLabel = (value) => {
    const labels = ['Bajo', 'Medio', 'Alto'];
    return labels[value];
  };

  return (
    <div className="min-h-screen bg-background text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-card px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <img src={octopusLogo} alt="Octopus Logo" className="w-10 h-10 rounded-md" />
            <h2 className="text-xl font-bold">Octopus</h2>
          </div>
          <div className="relative flex items-center bg-background border border-white/10 rounded-lg px-4 py-2.5 w-96">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/50 mr-2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder="Buscar en configuración..."
              className="bg-transparent border-none outline-none text-white placeholder:text-white/50 w-full"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=John"
              alt="John Paul"
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm">John Paul</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-8">Configuración</h1>

        {/* Connected Accounts */}
        <section className="bg-card rounded-lg p-6 mb-6 border border-white/10">
          <h2 className="text-xl font-semibold mb-4">Cuentas conectadas</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-400">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <div className="font-medium">JohnPaul@gmail.com</div>
                  <div className="text-sm text-white/60">Última sincronización: Hace 2 horas</div>
                </div>
              </div>
              <button className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors border border-red-500/30">
                Desconectar
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-background rounded-lg border border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-400">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <div className="font-medium">JohnPaul@outlook.com</div>
                  <div className="text-sm text-white/60">Última sincronización: Hace 5 horas</div>
                </div>
              </div>
              <button className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors border border-red-500/30">
                Desconectar
              </button>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-card rounded-lg p-6 mb-6 border border-white/10">
          <h2 className="text-xl font-semibold mb-4">Categorías</h2>
          <div className="space-y-2 mb-4">
            {['Facturas', 'Viajes', 'Personal'].map((category) => (
              <div key={category} className="flex items-center gap-3 p-3 bg-background rounded-lg border border-white/10 cursor-move hover:border-primary-light/50 transition-colors">
                <svg className="drag-handle text-white/40" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="5" r="1"/>
                  <circle cx="9" cy="12" r="1"/>
                  <circle cx="9" cy="19" r="1"/>
                  <circle cx="15" cy="5" r="1"/>
                  <circle cx="15" cy="12" r="1"/>
                  <circle cx="15" cy="19" r="1"/>
                </svg>
                <span className="font-medium">{category}</span>
              </div>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors font-semibold">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Añadir categoría
          </button>
        </section>

        {/* Phishing Detector */}
        <section className="bg-card rounded-lg p-6 mb-6 border border-white/10">
          <h2 className="text-xl font-semibold mb-2">Detector de phishing</h2>
          <p className="text-white/70 mb-6 text-sm">
            Ajusta la sensibilidad del detector. Un nivel más alto ofrece mayor protección, pero puede marcar correos legítimos como sospechosos.
          </p>
          <div className="space-y-4">
            <div>
              <input
                type="range"
                min="0"
                max="2"
                value={phishingSensitivity}
                onChange={(e) => setPhishingSensitivity(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #7B4A99 0%, #7B4A99 ${phishingSensitivity * 50}%, rgba(255,255,255,0.1) ${phishingSensitivity * 50}%, rgba(255,255,255,0.1) 100%)`
                }}
              />
            </div>
            <div className="flex justify-between text-sm text-white/60">
              <span className={phishingSensitivity === 0 ? 'text-primary-light font-semibold' : ''}>Bajo</span>
              <span className={phishingSensitivity === 1 ? 'text-primary-light font-semibold' : ''}>Medio</span>
              <span className={phishingSensitivity === 2 ? 'text-primary-light font-semibold' : ''}>Alto</span>
            </div>
            <div className="text-center text-sm font-medium text-primary-light mt-2">
              Nivel actual: {getSensitivityLabel(phishingSensitivity)}
            </div>
          </div>
        </section>

        {/* Automatic Rules */}
        <section className="bg-card rounded-lg p-6 mb-6 border border-white/10">
          <h2 className="text-xl font-semibold mb-4">Reglas automáticas</h2>
          <div className="bg-background rounded-lg p-4 border border-white/10 mb-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-bold text-primary-light">SI</span>
              <select className="px-3 py-2 bg-card border border-white/10 rounded-lg text-white outline-none focus:border-primary-light">
                <option>Remitente</option>
                <option>Asunto</option>
                <option>Cuerpo</option>
              </select>
              <select className="px-3 py-2 bg-card border border-white/10 rounded-lg text-white outline-none focus:border-primary-light">
                <option>contiene</option>
                <option>es igual a</option>
                <option>empieza con</option>
                <option>termina con</option>
              </select>
              <input
                type="text"
                placeholder="'factura'"
                defaultValue="'factura'"
                className="px-3 py-2 bg-card border border-white/10 rounded-lg text-white outline-none focus:border-primary-light flex-1 min-w-[120px]"
              />
              <span className="font-bold text-primary-light">ENTONCES</span>
              <select className="px-3 py-2 bg-card border border-white/10 rounded-lg text-white outline-none focus:border-primary-light">
                <option>Mover a</option>
                <option>Marcar como</option>
                <option>Eliminar</option>
              </select>
              <select className="px-3 py-2 bg-card border border-white/10 rounded-lg text-white outline-none focus:border-primary-light">
                <option>Facturas</option>
                <option>Viajes</option>
                <option>Personal</option>
              </select>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg transition-colors font-semibold">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Añadir Regla
          </button>
        </section>

        {/* Privacy */}
        <section className="bg-card rounded-lg p-6 border border-white/10">
          <h2 className="text-xl font-semibold mb-4">Privacidad</h2>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="font-semibold mb-2">No almacenar contenido de correos</h3>
              <p className="text-sm text-white/70">
                Al activar esta opción, el análisis de los correos se realizará exclusivamente en tu dispositivo. Esto puede afectar la sincronización entre dispositivos.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
              <input
                type="checkbox"
                checked={privacyMode}
                onChange={(e) => setPrivacyMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-14 h-7 bg-white/10 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-light/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </section>

        {/* Back to Inbox */}
        <div className="mt-8 text-center">
          <Link
            to="/inbox"
            className="inline-flex items-center gap-2 text-white/90 hover:text-primary-light transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Volver a la bandeja de entrada
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Settings;
