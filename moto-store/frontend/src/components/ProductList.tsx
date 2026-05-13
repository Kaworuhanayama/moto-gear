import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShoppingCart, Filter } from 'lucide-react';

const mockProducts = [
  { id: 1, name: 'Llanta Deportiva Michelin Pilot Street 2', price: 120.99, category: 'Neumáticos', image: 'https://images.unsplash.com/photo-1620023405391-7db1387d7b32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Kit de Arrastre Racing', price: 85.50, category: 'Transmisión', image: 'https://images.unsplash.com/photo-1599815041495-2aa06316ef5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Filtro de Aire Alto Flujo K&N', price: 45.00, category: 'Motor', image: 'https://images.unsplash.com/photo-1600122756317-a006c4b2b3ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Pastillas de Freno Sintetizadas', price: 35.99, category: 'Frenos', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Escape Deportivo Acero Inoxidable', price: 299.99, category: 'Accesorios', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'Aceite Sintético 10W-40 4T', price: 22.50, category: 'Mantenimiento', image: 'https://images.unsplash.com/photo-1610492196696-6e469b6dc67b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }
];

const categories = ['Todos', 'Neumáticos', 'Transmisión', 'Motor', 'Frenos', 'Accesorios', 'Mantenimiento'];

// Componente para tarjeta 3D individual
const ProductCard3D = ({ product, onAdd }: { product: any, onAdd: () => void }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col h-full bg-[#0a0a0a] rounded-3xl border border-white/5 group hover:border-primary/50 transition-colors duration-300"
    >
      {/* Resplandor interno 3D */}
      <div 
        className="absolute inset-0 z-0 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, var(--color-primary) 0%, transparent 70%)',
          transform: 'translateZ(-20px)'
        }}
      />

      <div className="relative z-10 flex flex-col h-full bg-[#0a0a0a] rounded-3xl overflow-hidden shadow-2xl" style={{ transform: 'translateZ(30px)' }}>
        <div className="relative h-64 overflow-hidden bg-black">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
          />
          <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-white border border-white/10 uppercase tracking-wider">
            {product.category}
          </div>
        </div>
        
        <div className="p-8 flex flex-col flex-grow relative">
          <h3 className="text-xl font-bold text-white mb-4 line-clamp-2 leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
          
          <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/5">
            <span className="text-3xl font-black text-white tracking-tight">
              ${product.price.toFixed(2)}
            </span>
            <button 
              onClick={onAdd}
              className="bg-white/5 hover:bg-primary text-white hover:text-black p-4 rounded-2xl transition-all duration-300 group/btn shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(118,185,0,0.5)]"
            >
              <ShoppingCart className="h-6 w-6 group-hover/btn:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface ProductListProps {
  addToCart: (product: any) => void;
}

const ProductList = ({ addToCart }: ProductListProps) => {
  const [products, setProducts] = useState(mockProducts);
  const [activeCategory, setActiveCategory] = useState('Todos');

  useEffect(() => {
    fetch('http://localhost:3001/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(err => {
        console.error('Error fetching products, using mock data:', err);
      });
  }, []);

  const filteredProducts = activeCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-32 bg-dark-bg relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
              Componentes <span className="text-primary glow-text">Premium</span>
            </h2>
            <p className="text-slate-400 text-xl font-light">Equipa tu máquina con la tecnología más avanzada del mercado.</p>
          </div>
          
          <div className="mt-8 lg:mt-0 flex items-center gap-2 overflow-x-auto pb-4 w-full lg:w-auto hide-scrollbar scroll-smooth">
            <Filter className="h-5 w-5 text-slate-500 mr-2 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border ${
                  activeCategory === cat 
                    ? 'bg-primary text-black border-primary shadow-[0_0_15px_rgba(118,185,0,0.4)]' 
                    : 'bg-transparent text-slate-400 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Perspectiva para el efecto 3D global */}
        <div style={{ perspective: "2000px" }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProductCard3D 
                  product={product} 
                  onAdd={() => addToCart(product)} 
                />
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="mt-24 text-center">
          <button className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-300 bg-transparent border-2 border-primary rounded-full hover:bg-primary hover:text-black hover:shadow-[0_0_30px_rgba(118,185,0,0.5)] overflow-hidden">
            <span className="relative z-10">Descubrir Más Productos</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductList;
