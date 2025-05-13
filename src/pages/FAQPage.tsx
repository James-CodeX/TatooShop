import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { faqCategories, faqItems } from '../data/faq';

const FAQPage = () => {
  const [activeCategory, setActiveCategory] = useState('general');
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});
  
  const toggleItem = (id: string) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  
  const filteredFAQs = faqItems.filter(item => item.category === activeCategory);

  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary to-secondary">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="mb-4">FREQUENTLY ASKED QUESTIONS</h1>
            <p className="text-gray-400">
              Find answers to common questions about our tattoo services, process, aftercare, and more.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-primary">
        <div className="container">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {faqCategories.map(category => (
              <button
                key={category.id}
                className={`px-4 py-2 rounded-full transition-colors ${
                  activeCategory === category.id
                    ? 'bg-accent text-white'
                    : 'bg-secondary text-gray-300 hover:bg-secondary/70'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          {/* FAQ Items */}
          <div className="max-w-3xl mx-auto">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredFAQs.map((faq, index) => (
                <motion.div 
                  key={faq.id}
                  className="mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <button
                    className={`w-full flex items-center justify-between p-5 transition-colors rounded-t-lg ${
                      openItems[faq.id] 
                        ? 'bg-accent text-white'
                        : 'bg-secondary text-white hover:bg-secondary/70'
                    }`}
                    onClick={() => toggleItem(faq.id)}
                    aria-expanded={openItems[faq.id]}
                  >
                    <span className="text-left font-medium">{faq.question}</span>
                    <span className="ml-4">
                      {openItems[faq.id] ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                  
                  <AnimatePresence>
                    {openItems[faq.id] && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden rounded-b-lg"
                      >
                        <div className="p-5 bg-secondary/50 text-gray-300">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
            
            {filteredFAQs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400">No questions found in this category.</p>
              </div>
            )}
          </div>
          
          {/* Still Have Questions */}
          <motion.div 
            className="mt-16 bg-secondary p-8 rounded-lg text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl mb-4">Still Have Questions?</h2>
            <p className="text-gray-400 mb-6">
              If you couldn't find the answer to your question, feel free to reach out to us directly.
              We're here to help you with any concerns or inquiries.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="btn-primary group">
                Contact Us
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default FAQPage;