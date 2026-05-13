import { Motorbike, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Motorbike className="h-8 w-8 text-primary" />
              <span className="font-bold text-2xl tracking-tighter uppercase text-white">
                Moto<span className="text-primary">Gear</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              La tienda líder en repuestos y accesorios para motocicletas de alto rendimiento. Llevamos tu pasión al siguiente nivel con calidad garantizada.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm font-bold">
                FB
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm font-bold">
                TW
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm font-bold">
                IG
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Categorías</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Frenos y Suspensión</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Motor y Transmisión</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Accesorios y Tuning</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Neumáticos</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Equipamiento Piloto</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Sobre Nosotros</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Políticas de Envío</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Devoluciones</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Términos y Condiciones</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Privacidad</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">123 Avenida Velocidad, Zona Racing, MotorCity 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-slate-400 text-sm">+57 300 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-slate-400 text-sm">contacto@motogear.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} MotoGear. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            {/* Simulación de métodos de pago */}
            <div className="h-8 w-12 bg-white/5 rounded rounded-md"></div>
            <div className="h-8 w-12 bg-white/5 rounded rounded-md"></div>
            <div className="h-8 w-12 bg-white/5 rounded rounded-md"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
