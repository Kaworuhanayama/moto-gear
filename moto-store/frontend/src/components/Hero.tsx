import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const yText = useTransform(scrollY, [0, 1000], [0, 150]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-black perspective-[1000px]">
      
      {/* Background with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1558981806-ec527fa84c39?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")',
          y: yBg,
          scale: 1.1 // Prevent edges showing during scroll
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
        
        {/* Glow effect on the background image */}
        <div className="absolute inset-0 bg-primary/10 mix-blend-color"></div>
      </motion.div>

      {/* Grid overlay for tech feel */}
      <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-start"
        style={{ y: yText, opacity }}
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, rotateX: 20, y: 50 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} // Apple-like ease
          >
            <h2 className="text-primary font-bold tracking-widest uppercase mb-4 text-sm md:text-base flex items-center gap-2">
              <span className="w-8 h-[2px] bg-primary"></span>
              Ingeniería de Precisión
            </h2>
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black text-white tracking-tighter leading-[0.85] mb-8">
              RENDIMIENTO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-primary via-primary to-primary-dark drop-shadow-[0_0_30px_rgba(118,185,0,0.4)]">
                ABSOLUTO.
              </span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl md:text-3xl text-slate-400 mb-12 max-w-2xl font-light leading-snug"
          >
            Experimenta el poder sin concesiones. Diseñado para dominar la pista.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-6"
          >
            <a href="#products" className="group flex items-center justify-center gap-3 bg-primary hover:bg-white text-black px-10 py-5 rounded-full font-black text-lg transition-all duration-300 shadow-[0_0_20px_rgba(118,185,0,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.8)] scale-100 hover:scale-105 active:scale-95">
              Explorar Catálogo
              <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
            </a>
            <a href="#benefits" className="group flex items-center justify-center px-10 py-5 rounded-full font-bold text-lg text-white border border-white/20 hover:border-primary hover:bg-primary/10 transition-all duration-300 backdrop-blur-md">
              Descubrir Tecnología
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Mouse scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-primary"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
