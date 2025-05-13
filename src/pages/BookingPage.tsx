import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Calendar, Info, PenTool, Clock, DollarSign } from 'lucide-react';
import BookingForm from '../components/booking/BookingForm';

const BookingPage = () => {
  const [activeTab, setActiveTab] = useState('booking');

  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary to-secondary">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="mb-4">BOOK A SESSION</h1>
            <p className="text-gray-400">
              Ready to get inked? Book a consultation or appointment with us to discuss your ideas 
              and start your tattoo journey.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-primary">
        <div className="container">
          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-secondary inline-flex rounded-lg p-1">
              <button
                className={`px-6 py-3 rounded-md transition-colors ${
                  activeTab === 'booking'
                    ? 'bg-accent text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={() => setActiveTab('booking')}
              >
                Book Now
              </button>
              <button
                className={`px-6 py-3 rounded-md transition-colors ${
                  activeTab === 'process'
                    ? 'bg-accent text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={() => setActiveTab('process')}
              >
                Our Process
              </button>
              <button
                className={`px-6 py-3 rounded-md transition-colors ${
                  activeTab === 'policy'
                    ? 'bg-accent text-white'
                    : 'text-gray-300 hover:text-white'
                }`}
                onClick={() => setActiveTab('policy')}
              >
                Policies
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-4xl mx-auto">
            {/* Booking Form */}
            {activeTab === 'booking' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <BookingForm />
              </motion.div>
            )}

            {/* Process */}
            {activeTab === 'process' && (
              <motion.div
                className="bg-secondary p-8 rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="text-2xl mb-6 text-center">Our Tattoo Process</h2>
                
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                      <CalendarCheck className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">1. Initial Consultation</h3>
                      <p className="text-gray-400">
                        Book a consultation to discuss your tattoo ideas. We'll talk about design, 
                        placement, size, and your vision for the piece. This can be done in person 
                        or virtually.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                      <PenTool className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">2. Design Creation</h3>
                      <p className="text-gray-400">
                        After the consultation, we'll create a custom design based on your ideas.
                        We'll send you drafts for feedback and make revisions until you're completely
                        satisfied with the design.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                      <DollarSign className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">3. Deposit & Booking</h3>
                      <p className="text-gray-400">
                        Once the design is approved, you'll pay a deposit to secure your appointment.
                        The deposit is typically 25% of the estimated total and goes toward the final cost.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                      <Calendar className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">4. Tattoo Session</h3>
                      <p className="text-gray-400">
                        On the day of your appointment, we'll make final adjustments to the design
                        and placement before beginning the tattoo process. Depending on the size and 
                        complexity, this may require multiple sessions.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                      <Info className="text-accent" size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">5. Aftercare</h3>
                      <p className="text-gray-400">
                        We'll provide detailed aftercare instructions to ensure proper healing.
                        A follow-up appointment may be scheduled for touch-ups if needed after
                        the healing process.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Policy */}
            {activeTab === 'policy' && (
              <motion.div
                className="bg-secondary p-8 rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="text-2xl mb-6 text-center">Studio Policies</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl mb-2 flex items-center">
                      <DollarSign className="text-accent mr-2" size={20} />
                      Deposit & Payment
                    </h3>
                    <ul className="list-disc pl-6 text-gray-400 space-y-2">
                      <li>A 25% non-refundable deposit is required to secure your appointment</li>
                      <li>Deposits are applied toward the total cost of your tattoo</li>
                      <li>We accept cash, credit cards, and mobile payment apps</li>
                      <li>Final payment is due at the completion of your session</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl mb-2 flex items-center">
                      <Calendar className="text-accent mr-2" size={20} />
                      Rescheduling & Cancellations
                    </h3>
                    <ul className="list-disc pl-6 text-gray-400 space-y-2">
                      <li>48-hour notice is required for rescheduling or cancellation</li>
                      <li>Late cancellations (less than 48 hours) forfeit the deposit</li>
                      <li>No-shows forfeit their deposit and may be required to pay a larger deposit for future appointments</li>
                      <li>We understand emergencies happen - please contact us as soon as possible</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl mb-2 flex items-center">
                      <Clock className="text-accent mr-2" size={20} />
                      Timing & Arrival
                    </h3>
                    <ul className="list-disc pl-6 text-gray-400 space-y-2">
                      <li>Please arrive 15 minutes before your scheduled appointment</li>
                      <li>Late arrivals may result in reduced tattoo time or rescheduling</li>
                      <li>For extensive pieces, we may schedule multiple sessions</li>
                      <li>Breaks are included in your booked time</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl mb-2 flex items-center">
                      <Info className="text-accent mr-2" size={20} />
                      Age & Health Requirements
                    </h3>
                    <ul className="list-disc pl-6 text-gray-400 space-y-2">
                      <li>You must be 18+ with valid ID to get tattooed</li>
                      <li>Inform us of any medical conditions, allergies, or medications</li>
                      <li>We cannot tattoo pregnant or nursing individuals</li>
                      <li>Please do not come to your appointment under the influence of alcohol or drugs</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default BookingPage;