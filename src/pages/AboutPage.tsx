import { motion } from 'framer-motion';
import { Award, Clock, MapPin } from 'lucide-react';

const AboutPage = () => {
  const milestones = [
    { year: 2012, title: 'Apprenticeship Completed', description: 'Completed apprenticeship under master artist James Miller in Los Angeles' },
    { year: 2014, title: 'First Convention Award', description: 'Won "Best Realistic Tattoo" at the NYC Ink Festival' },
    { year: 2016, title: 'Guest Artist Tours', description: 'Toured as guest artist at top studios across Europe and Asia' },
    { year: 2019, title: 'Studio Opening', description: 'Opened Ink Artistry Studio in downtown New York' },
    { year: 2022, title: 'Industry Recognition', description: 'Featured in International Tattoo Magazine\'s "Artists to Watch"' },
    { year: 2024, title: 'Studio Expansion', description: 'Expanded the studio and brought on two additional talented artists' },
  ];

  return (
    <>
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary to-secondary">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="mb-4">ABOUT THE ARTIST</h1>
            <p className="text-gray-400">
              Get to know the artist behind the ink and the story of how Ink Artistry came to be.
            </p>
          </div>
        </div>
      </section>

      {/* Artist Bio Section */}
      <section className="section bg-primary">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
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
              viewport={{ once: true }}
            >
              <h2 className="mb-4">MEET ALEX RIVERA</h2>
              <p className="text-xl text-gray-300 mb-4 font-medium">
                "I believe that every tattoo tells a story, and it's my privilege to help people tell theirs."
              </p>
              <p className="text-gray-400">
                Born and raised in New York, I found my passion for art at an early age. What started as 
                sketching in notebooks evolved into a lifelong dedication to visual storytelling through tattoos.
              </p>
              <p className="text-gray-400">
                After studying fine arts at the School of Visual Arts in Manhattan, I apprenticed under 
                renowned tattoo artist James Miller in Los Angeles, where I honed my technical skills and 
                developed my distinctive style blending realism with creative composition.
              </p>
              <p className="text-gray-400">
                I specialize in creating detailed, meaningful pieces that honor each client's vision while 
                bringing my artistic perspective to enhance the final result. Whether it's a small, delicate 
                design or an elaborate full sleeve, I approach each project with the same level of dedication 
                and care.
              </p>
              <p className="text-gray-400">
                When I'm not tattooing, you can find me painting, traveling for inspiration, or teaching 
                workshops to emerging artists. My work has been featured in several tattoo publications and 
                has earned recognition at international conventions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-secondary/50 rounded-lg p-8 text-center"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-display text-accent mb-2">1,200+</div>
              <div className="text-gray-300">Satisfied Clients</div>
            </motion.div>
            <motion.div 
              className="bg-secondary/50 rounded-lg p-8 text-center"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-display text-accent mb-2">10+</div>
              <div className="text-gray-300">Years Experience</div>
            </motion.div>
            <motion.div 
              className="bg-secondary/50 rounded-lg p-8 text-center"
              whileInView={{ opacity: [0, 1], y: [20, 0] }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-display text-accent mb-2">8</div>
              <div className="text-gray-300">Industry Awards</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Studio Section */}
      <section className="section bg-primary">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="order-2 lg:order-1 space-y-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4">THE STUDIO</h2>
              <p className="text-gray-400">
                Located in the heart of New York City, Ink Artistry was founded with the vision of creating 
                a welcoming, professional environment where art and self-expression flourish. Our studio combines 
                the highest standards of cleanliness and safety with a comfortable, creative atmosphere.
              </p>
              <p className="text-gray-400">
                We pride ourselves on maintaining a space that feels more like an art gallery than a traditional 
                tattoo shop. Clean lines, gallery lighting, and thoughtful design create the perfect setting for 
                the intimate and personal experience of getting tattooed.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center space-x-3">
                  <Clock className="text-accent flex-shrink-0" size={20} />
                  <div>
                    <h4 className="text-white font-medium">Studio Hours</h4>
                    <p className="text-gray-400 text-sm">Mon-Fri: 11AM-8PM<br />Sat: 10AM-6PM</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="text-accent flex-shrink-0" size={20} />
                  <div>
                    <h4 className="text-white font-medium">Location</h4>
                    <p className="text-gray-400 text-sm">123 Ink Street, Suite 101<br />New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              className="order-1 lg:order-2"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/6867370/pexels-photo-6867370.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" 
                    alt="Studio Interior" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/7195829/pexels-photo-7195829.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" 
                    alt="Tattoo Station" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-2 aspect-video rounded-lg overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/3848740/pexels-photo-3848740.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" 
                    alt="Studio Entrance" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey/Timeline Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">MY JOURNEY</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The path to becoming a professional tattoo artist has been filled with learning, 
              growth, and unforgettable experiences.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-accent/30"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div 
                  key={milestone.year}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-accent z-10 flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  
                  {/* Content */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                    <div className="bg-primary p-6 rounded-lg">
                      <div className="text-accent font-display text-2xl">{milestone.year}</div>
                      <h3 className="text-xl mb-2">{milestone.title}</h3>
                      <p className="text-gray-400">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards/Recognitions Section */}
      <section className="section bg-primary">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="mb-4">AWARDS & RECOGNITIONS</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              I'm honored to have received recognition for my work in the tattoo industry over the years.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <motion.div
                key={item}
                className="bg-secondary p-6 rounded-lg flex items-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <Award className="text-accent mr-4 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg mb-1">
                    {[
                      "Best Realistic Tattoo",
                      "Artist of the Year",
                      "Best Black & Gray",
                      "Innovation in Tattooing",
                      "Best Neo-Traditional",
                      "Client Choice Award"
                    ][index]}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">
                    {[
                      "NYC Ink Festival 2014",
                      "Tattoo Artist Magazine 2016",
                      "International Tattoo Convention 2018",
                      "Art & Ink Awards 2020",
                      "East Coast Expo 2022",
                      "Community Choice Awards 2023"
                    ][index]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;