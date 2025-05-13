import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ArtistBio = () => {
  return (
    <section className="section bg-gradient-to-b from-primary to-secondary">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1759622/pexels-photo-1759622.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260"
                  alt="Alex Rivera, Tattoo Artist"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent p-4 rounded-lg shadow-xl">
                <p className="font-display text-2xl">10+ YEARS</p>
                <p className="text-sm text-white/80">Professional Experience</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="mb-4">MEET THE ARTIST</h2>
            <p className="text-xl text-gray-300 mb-4 font-medium">
              Alex Rivera, creating permanent art through the language of ink
            </p>
            <p className="text-gray-400">
              With over a decade of experience in the art of tattooing, Alex has developed a distinctive 
              style that blends traditional techniques with modern approaches. Specializing in detailed 
              realism and vibrant neo-traditional designs, every piece is crafted with passion and precision.
            </p>
            <p className="text-gray-400">
              After training with some of the industry's most respected artists in Los Angeles and New York, 
              Alex opened Ink Artistry Studio to provide a welcoming, professional environment where clients 
              can transform their ideas into meaningful pieces of body art.
            </p>
            <div className="pt-4">
              <Link to="/about" className="btn-outline group">
                More About Me
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ArtistBio;