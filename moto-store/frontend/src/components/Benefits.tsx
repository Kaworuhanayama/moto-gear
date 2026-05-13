import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Truck, Wrench } from 'lucide-react';

const features = [
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Aceleración Cuántica',
    description: 'Componentes forjados para exprimir cada caballo de fuerza de tu motor.'
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Blindaje Nivel Pista',
    description: 'Materiales aeroespaciales garantizados contra los desgastes más extremos.'
  },
  {
    icon: <Truck className="h-10 w-10 text-primary" />,
    title: 'Logística Hipersónica',
    description: 'Envíos procesados por IA para que recibas tus piezas antes del siguiente track day.'
  },
  {
    icon: <Wrench className="h-10 w-10 text-primary" />,
    title: 'Soporte Ingeniería',
    description: 'No somos vendedores, somos técnicos especializados listos para optimizar tu setup.'
  }
];

const Benefits = () => {
  return (
    <section id="benefits" className="py-32 bg-black relative border-y border-white/5 overflow-hidden">
      {/* Luces de ambiente Nvidia Style */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
      <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight"
          >
            Ventaja <span className="text-primary glow-text">Competitiva</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400 max-w-3xl mx-auto font-light"
          >
            La diferencia entre ganar y perder está en los detalles. Nuestra tecnología te da el margen que necesitas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-[1px] rounded-3xl bg-white/5 hover:bg-gradient-to-b hover:from-primary/50 hover:to-white/5 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500 blur-xl"></div>
              
              <div className="relative h-full bg-[#0a0a0a] p-8 rounded-[23px] flex flex-col items-start z-10">
                <div className="mb-8 relative">
                  <div className="absolute inset-0 bg-primary blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-full"></div>
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors shadow-lg">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed font-light">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
