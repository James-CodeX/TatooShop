import { motion } from 'framer-motion';
import { ArrowRight, Calendar, PenTool, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookingCTA = () => {
  const processSteps = [
    {
      id: 1,
      icon: <MessageCircle size={28} className="text-accent" />,
      title: 'Consultation',
      description: 'Discuss your ideas, placement, and design preferences'
    },
    {
      id: 2,
      icon: <PenTool size={28} className="text-accent" />,
      title: 'Design',
      description: 'Receive custom artwork created specifically for you'
    },
    {
      id: 3,
      icon: <Calendar size={28} className="text-accent" />,
      title: 'Appointment',
      description: 'Schedule your session and bring your design to life'
    }
  ];

  return (
    <section className="section bg-primary">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="mb-4">READY TO GET INKED?</h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            Turn your vision into reality with our simple booking process.
            Start your tattoo journey today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.id}
              className="bg-secondary p-8 rounded-lg text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary mb-4">
                {step.icon}
              </div>
              <h3 className="text-xl mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="bg-accent/10 border border-accent/20 rounded-lg p-8 md:p-12 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <h3 className="text-2xl md:text-3xl mb-4">Begin Your Tattoo Journey</h3>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Whether you have a specific design in mind or need help bringing your idea to life,
            we're here to guide you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="btn-outline group">
              Contact Us
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
            <Link to="/booking" className="btn-primary group">
              Book a Consultation
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingCTA;