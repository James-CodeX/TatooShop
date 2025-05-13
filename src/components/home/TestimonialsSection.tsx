import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const nextTestimonial = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };
  
  const prevTestimonial = () => {
    setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };
  
  return (
    <section className="section py-20 bg-ink-texture bg-cover bg-center relative">
      <div className="absolute inset-0 bg-primary/90"></div>
      
      <div className="container relative z-10">
        <div className="mb-12 text-center">
          <h2 className="mb-4">CLIENT TESTIMONIALS</h2>
          <p className="max-w-2xl mx-auto text-gray-300">
            Don't just take our word for it. Here's what our clients have to say about their experiences.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative h-[350px] md:h-[250px]">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="absolute inset-0 flex flex-col items-center text-center p-8"
                initial={{ opacity: 0, x: 100 }}
                animate={{
                  opacity: activeIndex === index ? 1 : 0,
                  x: activeIndex === index ? 0 : 100,
                  pointerEvents: activeIndex === index ? 'auto' : 'none'
                }}
                transition={{ duration: 0.4 }}
              >
                <Quote className="text-accent mb-4" size={40} />
                <p className="text-xl md:text-2xl italic text-gray-100 mb-6">
                  "{testimonial.quote}"
                </p>
                <div>
                  <h4 className="text-white text-lg">{testimonial.name}</h4>
                  <p className="text-gray-400">{testimonial.service}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    activeIndex === index ? 'bg-accent' : 'bg-gray-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
              aria-label="Next testimonial"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;