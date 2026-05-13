import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('http://localhost:3001/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setStatus('success');
        toast.success('Mensaje enviado a la central', {
          icon: '🚀',
          style: { background: '#0a0a0a', color: '#fff', border: '1px solid #76b900' }
        });
        setTimeout(() => {
          setFormData({ name: '', email: '', message: '' });
          setStatus('idle');
        }, 3000);
      } else {
        throw new Error('Error en el servidor');
      }
    } catch (error) {
      console.error('Error enviando mensaje:', error);
      // Fallback para demo
      setTimeout(() => {
        setStatus('success');
        toast.success('Modo Demo: Mensaje enviado', {
          icon: '🚀',
          style: { background: '#0a0a0a', color: '#fff', border: '1px solid #76b900' }
        });
        setTimeout(() => {
          setFormData({ name: '', email: '', message: '' });
          setStatus('idle');
        }, 3000);
      }, 1000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden">
      {/* Elementos decorativos Nvidia/Apple Tech */}
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute left-0 top-1/2 w-[300px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#050505] rounded-[3rem] border border-white/5 p-8 md:p-16 shadow-2xl relative overflow-hidden">
          
          {/* Textura de cristal interna */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-bold tracking-widest uppercase mb-8">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  Conexión Directa
                </div>
                
                <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight leading-none">
                  SOPORTE <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
                    TÉCNICO.
                  </span>
                </h2>
                <p className="text-slate-400 text-xl mb-10 font-light leading-relaxed">
                  ¿Buscas una pieza específica que no está en el catálogo? Nuestros ingenieros localizarán el componente exacto para tu modelo.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(118,185,0,0.3)] transition-all shrink-0">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">Telemetría Inmediata</h4>
                      <p className="text-slate-500 font-light">Respuesta prioritaria garantizada en menos de 2 horas hábiles.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="bg-[#0a0a0a] p-10 rounded-[2.5rem] border border-white/10 shadow-2xl relative"
            >
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0a0a0a]/90 backdrop-blur-md z-20 flex flex-col items-center justify-center text-center p-10 rounded-[2.5rem] border border-primary/30"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                      className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 border border-primary/30 shadow-[0_0_30px_rgba(118,185,0,0.2)]"
                    >
                      <CheckCircle className="h-12 w-12 text-primary drop-shadow-[0_0_10px_rgba(118,185,0,0.8)]" />
                    </motion.div>
                    <h3 className="text-3xl font-black text-white mb-3">SISTEMA EN LÍNEA</h3>
                    <p className="text-primary text-lg font-medium">Datos transmitidos correctamente.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Identificación Piloto</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 text-white text-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner placeholder-slate-700"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Canal de Comunicación</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 text-white text-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner placeholder-slate-700"
                    placeholder="correo@servidor.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Requerimiento Técnico</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-black border border-white/10 rounded-2xl px-5 py-4 text-white text-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-inner placeholder-slate-700 resize-none"
                    placeholder="Describe la pieza, modelo de moto y año..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full group relative flex justify-center items-center gap-3 bg-white hover:bg-primary text-black font-black text-lg py-5 rounded-2xl transition-all duration-300 disabled:opacity-50 overflow-hidden mt-8"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {status === 'submitting' ? 'PROCESANDO DATOS...' : 'TRANSMITIR MENSAJE'}
                    {status !== 'submitting' && <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />}
                  </span>
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
