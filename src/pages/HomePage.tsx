import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PortfolioPreview from '../components/home/PortfolioPreview';
import ServicesPreview from '../components/home/ServicesPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import ArtistBio from '../components/home/ArtistBio';
import BookingCTA from '../components/home/BookingCTA';

const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url(https://images.pexels.com/photos/1894346/pexels-photo-1894346.jpeg)',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-primary/70"></div>
        </div>
        
        <motion.div 
          className="container relative z-10 text-center space-y-8 staggered-fade"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl tracking-tight font-display"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            CRAFT YOUR <span className="text-accent">STORY</span> IN INK
          </motion.h1>
          
          <motion.p 
            className="max-w-2xl mx-auto text-xl text-gray-300"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Custom tattoo designs by award-winning artist Alex Rivera. 
            Turning visions into permanent art since 2012.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link to="/portfolio" className="btn-outline group">
              Explore Portfolio
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
            <Link to="/booking" className="btn-primary group">
              Book a Session
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </motion.div>
        </motion.div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-white/70" size={30} />
        </div>
      </section>

      {/* Featured Portfolio Section */}
      <PortfolioPreview />
      
      {/* Artist Bio Section */}
      <ArtistBio />
      
      {/* Services Preview */}
      <ServicesPreview />
      
      {/* Testimonials */}
      <TestimonialsSection />
      
      {/* Booking CTA */}
      <BookingCTA />
    </>
  );
};

export default HomePage;