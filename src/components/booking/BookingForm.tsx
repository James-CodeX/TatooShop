import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, ArrowRight } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { services } from '../../data/services';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    preferredDate: null as Date | null,
    preferredTime: '',
    tattooDescription: '',
    size: '',
    placement: '',
    referenceImages: null as FileList | null,
    additionalInfo: '',
  });
  
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({ ...prev, referenceImages: e.target.files }));
    }
  };
  
  const handleDateChange = (date: Date | null) => {
    setFormData(prev => ({ ...prev, preferredDate: date }));
  };
  
  const nextStep = () => {
    setStep(prev => prev + 1);
  };
  
  const prevStep = () => {
    setStep(prev => prev - 1);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };
  
  if (submitted) {
    return (
      <motion.div 
        className="text-center py-12 bg-secondary rounded-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <CheckCircle className="mx-auto text-accent mb-4" size={60} />
        <h2 className="text-2xl mb-4">Booking Request Sent!</h2>
        <p className="text-gray-400 max-w-md mx-auto mb-6">
          Thank you for your booking request. We'll review your information and get back to you within 
          24-48 hours to confirm your appointment.
        </p>
        <button 
          onClick={() => {
            setFormData({
              name: '',
              email: '',
              phone: '',
              serviceType: '',
              preferredDate: null,
              preferredTime: '',
              tattooDescription: '',
              size: '',
              placement: '',
              referenceImages: null,
              additionalInfo: '',
            });
            setStep(1);
            setSubmitted(false);
          }}
          className="btn-primary"
        >
          Book Another Appointment
        </button>
      </motion.div>
    );
  }
  
  return (
    <div className="bg-secondary rounded-lg p-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl">Booking Request</h2>
        <div className="flex items-center space-x-2">
          <span className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-accent' : 'bg-gray-600'}`}></span>
          <span className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-accent' : 'bg-gray-600'}`}></span>
          <span className={`w-3 h-3 rounded-full ${step >= 3 ? 'bg-accent' : 'bg-gray-600'}`}></span>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        {/* Step 1: Personal Information */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl mb-4">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                  Full Name*
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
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
                  className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">
                Phone Number*
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
              />
            </div>
            
            <div className="mb-4">
              <label htmlFor="serviceType" className="block text-sm font-medium text-gray-300 mb-1">
                Service Type*
              </label>
              <select
                id="serviceType"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
              >
                <option value="">Select a service</option>
                {services.map(service => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex justify-end mt-6">
              <button
                type="button"
                onClick={nextStep}
                className="btn-primary group"
                disabled={!formData.name || !formData.email || !formData.phone || !formData.serviceType}
              >
                Next
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </button>
            </div>
          </motion.div>
        )}
        
        {/* Step 2: Appointment Details */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl mb-4">Appointment Details</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Preferred Date*
              </label>
              <div className="relative">
                <DatePicker
                  selected={formData.preferredDate}
                  onChange={handleDateChange}
                  minDate={new Date()}
                  className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                  placeholderText="Select a date"
                  wrapperClassName="w-full"
                  required
                />
                <Calendar className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" size={18} />
              </div>
            </div>
            
            <div className="mb-4">
              <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-300 mb-1">
                Preferred Time*
              </label>
              <select
                id="preferredTime"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
              >
                <option value="">Select a time</option>
                <option value="Morning (11AM-1PM)">Morning (11AM-1PM)</option>
                <option value="Afternoon (1PM-4PM)">Afternoon (1PM-4PM)</option>
                <option value="Evening (4PM-7PM)">Evening (4PM-7PM)</option>
              </select>
            </div>
            
            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={prevStep}
                className="btn-outline"
              >
                Back
              </button>
              
              <button
                type="button"
                onClick={nextStep}
                className="btn-primary group"
                disabled={!formData.preferredDate || !formData.preferredTime}
              >
                Next
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </button>
            </div>
          </motion.div>
        )}
        
        {/* Step 3: Tattoo Details */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl mb-4">Tattoo Details</h3>
            
            <div className="mb-4">
              <label htmlFor="tattooDescription" className="block text-sm font-medium text-gray-300 mb-1">
                Description of Your Tattoo Idea*
              </label>
              <textarea
                id="tattooDescription"
                name="tattooDescription"
                value={formData.tattooDescription}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                placeholder="Please describe your tattoo idea in detail..."
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="size" className="block text-sm font-medium text-gray-300 mb-1">
                  Approximate Size*
                </label>
                <select
                  id="size"
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                >
                  <option value="">Select a size</option>
                  <option value="Small (2-3 inches)">Small (2-3 inches)</option>
                  <option value="Medium (3-5 inches)">Medium (3-5 inches)</option>
                  <option value="Large (5-8 inches)">Large (5-8 inches)</option>
                  <option value="Extra Large (8+ inches)">Extra Large (8+ inches)</option>
                  <option value="Full sleeve/leg/back">Full sleeve/leg/back</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="placement" className="block text-sm font-medium text-gray-300 mb-1">
                  Placement on Body*
                </label>
                <input
                  type="text"
                  id="placement"
                  name="placement"
                  value={formData.placement}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                  placeholder="e.g., Left forearm, Right shoulder, etc."
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label htmlFor="referenceImages" className="block text-sm font-medium text-gray-300 mb-1">
                Reference Images
              </label>
              <input
                type="file"
                id="referenceImages"
                name="referenceImages"
                onChange={handleFileChange}
                multiple
                accept="image/*"
                className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-accent file:text-white hover:file:bg-red-700"
              />
              <p className="text-xs text-gray-500 mt-1">Upload images for reference (optional)</p>
            </div>
            
            <div className="mb-4">
              <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-300 mb-1">
                Additional Information
              </label>
              <textarea
                id="additionalInfo"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 bg-primary/50 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-white"
                placeholder="Any additional details, questions, or concerns..."
              />
            </div>
            
            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={prevStep}
                className="btn-outline"
              >
                Back
              </button>
              
              <button
                type="submit"
                className="btn-primary group"
                disabled={submitting || !formData.tattooDescription || !formData.size || !formData.placement}
              >
                {submitting ? 'Submitting...' : 'Submit Booking Request'}
                {!submitting && <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />}
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </div>
  );
};

export default BookingForm;