import { useState } from 'react';
import { Link } from 'react-router-dom';
import octopusLogo from '../assets/images/octopus.webp';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [success, setSuccess] = useState(false);

  const checkPasswordStrength = (pass) => {
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[!@#$%^&*]/.test(pass)) strength++;
    setPasswordStrength(strength);
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    checkPasswordStrength(newPassword);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-8 relative overflow-hidden bg-background">
      {/* Background animation */}
      <div
        className="absolute -top-1/2 -left-1/2 w-full h-full animate-[pulseAuth_8s_ease-in-out_infinite]"
        style={{
          background: 'radial-gradient(circle, rgba(230, 199, 156, 0.22) 0%, transparent 70%)'
        }}
      />

      <div className="bg-card rounded-2xl shadow-2xl w-full max-w-lg px-8 md:px-12 py-10 relative z-10 border border-white/10">
        <div className="text-center mb-8">
          <img src={octopusLogo} alt="Octopus Logo" className="w-15 h-15 mx-auto mb-4 rounded-xl" />
          <h2 className="text-3xl font-bold mb-2">Crea tu cuenta</h2>
          <p className="text-white/90">Únete a Octopus y protege tus correos</p>
          <div className="inline-flex items-center gap-2 bg-primary-light/15 border border-primary-light/40 px-4 py-2 rounded-full my-4 text-sm text-primary-light">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            Tu seguridad es nuestra prioridad
          </div>
        </div>

        {success && (
          <div className="bg-secondary/15 border border-secondary/40 text-[#F3E7D2] px-4 py-4 rounded-lg text-sm mb-4">
            ¡Registro exitoso! Revisa tu correo para verificar tu cuenta.
          </div>
        )}

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <label htmlFor="firstname" className="font-semibold text-sm">Nombre</label>
            <input
              type="text"
              id="firstname"
              name="firstname"
              placeholder="Nombre"
              required
              className="px-4 py-3.5 border border-white/10 rounded-lg bg-card text-white transition-all focus:outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-light/15"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="lastname" className="font-semibold text-sm">Apellidos</label>
            <input
              type="text"
              id="lastname"
              name="lastname"
              placeholder="Apellidos"
              required
              className="px-4 py-3.5 border border-white/10 rounded-lg bg-card text-white transition-all focus:outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-light/15"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-semibold text-sm">Correo electrónico</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Ingresa tu correo"
              required
              className="px-4 py-3.5 border border-white/10 rounded-lg bg-card text-white transition-all focus:outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-light/15"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="font-semibold text-sm">Contraseña</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="Crea una contraseña segura"
                minLength="8"
                required
                className="w-full px-4 py-3.5 pr-12 border border-white/10 rounded-lg bg-card text-white transition-all focus:outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-light/15"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-1"
                onClick={() => setShowPassword(!showPassword)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>

            {/* Password Strength */}
            <div className="flex gap-2 mt-2">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-1 rounded transition-colors ${
                    i < passwordStrength
                      ? passwordStrength === 1
                        ? 'bg-red-500'
                        : passwordStrength === 2
                        ? 'bg-orange-500'
                        : 'bg-primary-light'
                      : 'bg-white/10'
                  }`}
                />
              ))}
            </div>

            {/* Password Requirements */}
            <div className="bg-white/[0.03] border border-white/10 rounded-lg p-4 mt-2 text-xs">
              <div className={`flex items-center gap-2 mb-2 ${password.length >= 8 ? 'text-secondary-2' : 'text-white/70'}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <circle cx="12" cy="12" r="10"/>
                </svg>
                Mínimo 8 caracteres
              </div>
              <div className={`flex items-center gap-2 mb-2 ${/[A-Z]/.test(password) ? 'text-secondary-2' : 'text-white/70'}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <circle cx="12" cy="12" r="10"/>
                </svg>
                Al menos una mayúscula
              </div>
              <div className={`flex items-center gap-2 mb-2 ${/[0-9]/.test(password) ? 'text-secondary-2' : 'text-white/70'}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <circle cx="12" cy="12" r="10"/>
                </svg>
                Al menos un número
              </div>
              <div className={`flex items-center gap-2 ${/[!@#$%^&*]/.test(password) ? 'text-secondary-2' : 'text-white/70'}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <circle cx="12" cy="12" r="10"/>
                </svg>
                Al menos un símbolo (!@#$%^&*)
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="confirm-password" className="font-semibold text-sm">Confirmar contraseña</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirm-password"
                name="confirm-password"
                placeholder="Repite tu contraseña"
                minLength="8"
                required
                className="w-full px-4 py-3.5 pr-12 border border-white/10 rounded-lg bg-card text-white transition-all focus:outline-none focus:border-primary-light focus:ring-4 focus:ring-primary-light/15"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-1"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <input type="checkbox" id="terms" name="terms" required className="w-4.5 h-4.5 cursor-pointer mt-1" />
            <label htmlFor="terms" className="text-sm text-white/90 cursor-pointer">
              Acepto los <a href="#" target="_blank" className="text-primary-light font-medium hover:underline">términos de uso</a> y la{' '}
              <a href="#" target="_blank" className="text-primary-light font-medium hover:underline">política de privacidad</a> de MailGuard
            </label>
          </div>

          <button
            type="submit"
            className="mt-2 px-6 py-3.5 rounded-lg bg-primary text-white font-bold hover:bg-primary-hover transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(98,47,123,0.5)]"
          >
            Crear Cuenta
          </button>
        </form>

        {/* OAuth Buttons */}
        <div className="flex flex-col gap-3 mt-4">
          <button className="flex items-center justify-center gap-3 px-6 py-3.5 border border-white/10 rounded-lg bg-white/5 text-white font-semibold hover:bg-white/10 hover:border-primary-hover hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(98,47,123,0.3)] transition-all">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Registrarse con Google
          </button>

          <button className="flex items-center justify-center gap-3 px-6 py-3.5 border border-white/10 rounded-lg bg-white/5 text-white font-semibold hover:bg-white/10 hover:border-primary-hover hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(98,47,123,0.3)] transition-all">
            <svg width="20" height="20" viewBox="0 0 23 23" fill="none">
              <path d="M0 0h11v11H0V0z" fill="#f25022"/>
              <path d="M12 0h11v11H12V0z" fill="#00a4ef"/>
              <path d="M0 12h11v11H0V12z" fill="#7fba00"/>
              <path d="M12 12h11v11H12V12z" fill="#ffb900"/>
            </svg>
            Registrarse con Microsoft
          </button>
        </div>

        <div className="text-center pt-8 mt-8 border-t border-white/10 text-sm text-white/90">
          ¿Ya tienes cuenta? <Link to="/login" className="text-primary-light font-semibold hover:text-primary-hover hover:underline">Inicia sesión aquí</Link>
        </div>

        <div className="text-center mt-6">
          <Link to="/" className="text-white/90 text-sm hover:text-primary-light">← Volver al inicio</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
