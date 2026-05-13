import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Motorbike } from 'lucide-react';
import { Link } from 'react-router-dom';
import LoginModal from './LoginModal';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar = ({ cartCount, onOpenCart }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-black/50 border border-white/10 group-hover:border-primary/50 transition-colors shadow-lg overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors"></div>
                  <Motorbike className="h-6 w-6 text-primary group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(118,185,0,0.8)]" />
                </div>
                <span className="font-extrabold text-2xl tracking-tighter uppercase text-white">
                  Moto<span className="text-primary glow-text">Gear</span>
                </span>
              </Link>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-1">
                <Link to="/" className="text-slate-300 hover:text-white hover:bg-white/5 transition-colors px-4 py-2 rounded-lg text-sm font-semibold tracking-wide">Inicio</Link>
                <a href="#products" className="text-slate-300 hover:text-white hover:bg-white/5 transition-colors px-4 py-2 rounded-lg text-sm font-semibold tracking-wide">Productos</a>
                <a href="#benefits" className="text-slate-300 hover:text-white hover:bg-white/5 transition-colors px-4 py-2 rounded-lg text-sm font-semibold tracking-wide">Beneficios</a>
                <a href="#contact" className="text-slate-300 hover:text-white hover:bg-white/5 transition-colors px-4 py-2 rounded-lg text-sm font-semibold tracking-wide">Contacto</a>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={onOpenCart}
                className="relative p-2 text-slate-300 hover:text-white transition-colors group"
              >
                <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-[10px] font-bold leading-none text-black transform translate-x-1/2 -translate-y-1/2 bg-primary rounded-full drop-shadow-[0_0_5px_rgba(118,185,0,0.8)]">
                    {cartCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="bg-primary hover:bg-primary-dark text-black px-6 py-2 rounded-xl font-bold transition-all glow-border hover:scale-105 active:scale-95"
              >
                Iniciar Sesión
              </button>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={onOpenCart}
                className="relative p-2 text-slate-300"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-black transform translate-x-1/2 -translate-y-1/2 bg-primary rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-300 hover:text-white p-2 bg-white/5 rounded-lg border border-white/10"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden glass-card mx-4 mt-2 border-t border-white/10 absolute left-0 right-0 top-full">
            <div className="px-4 pt-4 pb-6 space-y-2">
              <Link to="/" className="text-slate-300 hover:text-white hover:bg-white/5 block px-4 py-3 rounded-xl text-base font-medium transition-colors">Inicio</Link>
              <a href="#products" className="text-slate-300 hover:text-white hover:bg-white/5 block px-4 py-3 rounded-xl text-base font-medium transition-colors">Productos</a>
              <a href="#benefits" className="text-slate-300 hover:text-white hover:bg-white/5 block px-4 py-3 rounded-xl text-base font-medium transition-colors">Beneficios</a>
              <a href="#contact" className="text-slate-300 hover:text-white hover:bg-white/5 block px-4 py-3 rounded-xl text-base font-medium transition-colors">Contacto</a>
              <div className="pt-6">
                <button 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="w-full bg-primary hover:bg-primary-dark text-black px-5 py-3 rounded-xl font-bold transition-all glow-border shadow-lg"
                >
                  Iniciar Sesión
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
};

export default Navbar;
