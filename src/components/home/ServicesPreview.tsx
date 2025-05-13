import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/services';

const ServicesPreview = () => {
  return (
    <section className="section bg-secondary">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4">OUR SERVICES</h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            From custom designs to cover-ups, we offer a range of professional tattoo services 
            tailored to your unique vision and needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              className="bg-primary/50 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-50px' }}
            >
              <div className="flex items-start">
                <div className="mt-1 mr-4 text-accent">{service.icon}</div>
                <div>
                  <h3 className="text-xl mb-2">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  <div className="text-sm">
                    <span className="text-gray-300">Starting at </span>
                    <span className="text-accent font-bold">${service.startingPrice}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link to="/booking" className="btn-primary group">
            Book a Consultation
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;