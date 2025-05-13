import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioItems, categories } from '../data/portfolio';

const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.style === selectedCategory);

  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary to-secondary">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="mb-4">PORTFOLIO</h1>
            <p className="text-gray-400">
              Browse through our collection of tattoo artistry. Each piece tells a unique story 
              and showcases our commitment to quality and creativity.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-primary">
        <div className="container">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-accent text-white'
                  : 'bg-secondary text-gray-300 hover:bg-secondary/70'
              }`}
              onClick={() => setSelectedCategory('all')}
            >
              All Work
            </button>
            {categories.map(category => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-accent text-white'
                    : 'bg-secondary text-gray-300 hover:bg-secondary/70'
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                className="card-hover group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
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
                      <p className="text-gray-400 text-sm mt-2">{item.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default PortfolioPage;