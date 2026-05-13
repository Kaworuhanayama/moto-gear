import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import ProductList from '../components/ProductList';
import ContactForm from '../components/ContactForm';
import type { Product } from '../types';

interface HomeProps {
  addToCart: (product: Product) => void;
}

const Home = ({ addToCart }: HomeProps) => {
  return (
    <>
      <Hero />
      <Benefits />
      <ProductList addToCart={addToCart} />
      <ContactForm />
    </>
  );
};

export default Home;
