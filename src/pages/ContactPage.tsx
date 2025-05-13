import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary to-secondary">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="mb-4">CONTACT US</h1>
            <p className="text-gray-400">
              Have questions or want to learn more about our tattoo services? 
              Get in touch with us for a personalized response.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-primary">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl mb-6">GET IN TOUCH</h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <MapPin className="text-accent mr-4 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl mb-1">Visit Us</h3>
                    <p className="text-gray-400">
                      123 Ink Street, Suite 101<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="text-accent mr-4 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl mb-1">Call Us</h3>
                    <p className="text-gray-400">
                      <a href="tel:+1234567890" className="hover:text-white transition-colors">
                        (123) 456-7890
                      </a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="text-accent mr-4 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl mb-1">Email Us</h3>
                    <p className="text-gray-400">
                      <a href="mailto:info@inkartistry.com" className="hover:text-white transition-colors">
                        info@inkartistry.com
                      </a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="text-accent mr-4 mt-1" size={24} />
                  <div>
                    <h3 className="text-xl mb-1">Our Hours</h3>
                    <p className="text-gray-400">
                      Monday - Friday: 11AM - 8PM<br />
                      Saturday: 10AM - 6PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl mb-4">Need a Tattoo?</h3>
                <p className="text-gray-400 mb-4">
                  If you're looking to book a tattoo appointment, please use our booking system for faster service.
                </p>
                <Link to="/booking" className="btn-primary">
                  Book an Appointment
                </Link>
              </div>
            </motion.div>
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {!isSubmitted ? (
                <>
                  <h2 className="text-2xl mb-6">SEND US A MESSAGE</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                        Your Name*
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-secondary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                        Email Address*
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-secondary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-1">
                        Subject*
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-secondary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                      >
                        <option value="">Select a subject</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Tattoo Question">Tattoo Question</option>
                        <option value="Booking Issue">Booking Issue</option>
                        <option value="Aftercare Question">Aftercare Question</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                        Your Message*
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-2 bg-secondary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="btn-primary flex items-center justify-center w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : (
                        <>
                          Send Message
                          <Send className="ml-2" size={18} />
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <motion.div 
                  className="text-center py-16 h-full flex flex-col items-center justify-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="text-accent mb-4" size={60} />
                  <h2 className="text-2xl mb-4">Message Sent!</h2>
                  <p className="text-gray-400 max-w-md mx-auto mb-6">
                    Thank you for reaching out. We've received your message and will respond 
                    within 24-48 hours.
                  </p>
                  <button 
                    onClick={() => {
                      setFormData({
                        name: '',
                        email: '',
                        subject: '',
                        message: ''
                      });
                      setIsSubmitted(false);
                    }}
                    className="btn-outline"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="mb-4">FIND US</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Located in the heart of downtown, our studio is easily accessible by public transportation 
              and has parking options nearby.
            </p>
          </div>
          
          <div className="aspect-video rounded-lg overflow-hidden">
            {/* This would typically be an iframe with Google Maps embedded */}
            {/* For this example, we'll use a placeholder image */}
            <div className="w-full h-full bg-primary/50 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="mx-auto text-accent mb-4" size={40} />
                <h3 className="text-xl mb-2">Ink Artistry Studio</h3>
                <p className="text-gray-400">
                  123 Ink Street, Suite 101<br />
                  New York, NY 10001
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;