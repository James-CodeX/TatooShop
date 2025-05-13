import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolioItems } from '../../data/portfolio';

const PortfolioPreview = () => {
  // Get the first 6 items for the preview
  const featuredItems = portfolioItems.slice(0, 6);

  return (
    <section className="section bg-primary">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4">FEATURED WORK</h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            Explore a selection of unique tattoo designs created for clients who trusted 
            us with their personal stories and artistic visions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="card-hover group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6">
                    <h3 className="text-white text-xl">{item.title}</h3>
                    <p className="text-gray-300 text-sm">{item.style}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link to="/portfolio" className="btn-outline group">
            View Full Portfolio
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PortfolioPreview;