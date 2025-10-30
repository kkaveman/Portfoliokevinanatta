import React from 'react';
import ImageCard from '../ImageCard';
import AnimatedSection from '../AnimatedSection';
import { motion } from "motion/react";

const HomePage = () => {
  // Add gallery data
  const galleryImages = [
    {
      image: "/src/assets/images/OrionNebula.png",
      title: "Orion Nebula",
      description: "1256 x 10s exposures\nSeestar S50\nBortle 7"
    },
    {
      image: "/src/assets/images/Dumbell.png",
      title: "Dumbbell Nebula",
      description: "506x10s exposures\nSeestar S50\nBortle 7"
    },
    {
      image: "/src/assets/images/background_hero.png",
      title: "Milky Way Core",
      description: "120 x 30s exposures\nStar tracker + Xiaomi 13T\nBortle 4"
    }
  ];

  return (
    <>
      
      {/* Hero Section */}
      <section id="home" className="parallax min-h-screen flex items-center justify-center relative" style={{ backgroundImage: "url('/src/assets/images/background_hero.png')" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="typewriter mb-8">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">Informatics Engineer by Day</h1>
          </div>
          <div className="typewriter">
            <h1 className="text-3xl md:text-5xl font-bold gradient-text">Astrophotographer by Night</h1>
          </div>
          <p className="mt-8 text-xl md:text-2xl text-stone-300 max-w-3xl mx-auto">Bridging the cosmos and code through computational astronomy and deep space imaging</p>
          <div className="mt-12 flex justify-center space-x-6">
            <a href="#projects" className="px-8 py-3 border border-stone-500 text-stone-300 font-medium rounded-md hover:bg-stone-900 transition duration-300">View Projects</a>
            <a href="#gallery" className="px-8 py-3 bg-stone-700 text-white font-medium rounded-md hover:bg-stone-600 transition duration-300">Astro Gallery</a>
          </div>
        </div>

        {/* Image credit link */}
        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          href="/gallery/astrophoto/milky_way"
          className="absolute bottom-32 right-8 text-sm text-stone-400 hover:text-white transition-colors duration-300 flex items-center space-x-1 z-10"
        >
          <span>View this image</span>
          <span className="text-xs">→</span>
        </motion.a>

        {/* FADE TRANSITION OVERLAY */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl font-bold gradient-text"
              >
                About Me
              </motion.h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '6rem' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="h-1 bg-stone-500 mx-auto mt-4"
              />
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <motion.img
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ duration: 0.3 }}
                src="/src/assets/images/meandgalaxy.jpg"
                alt="Profile"
                className="rounded-lg shadow-xl w-full h-auto"
              />
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute -inset-2 border-2 border-stone-500 rounded-lg -z-10"
              />
            </motion.div>
            
            <div>

              
              <h3 className="text-2xl font-bold text-white mb-4">Informatics Engineer & Space Enthusiast</h3>
              <p className="text-stone-300 mb-6">Hello! my name is Kevin Anatta Foong, I'm a passionate Informatics Engineering professional with a deep fascination for the cosmos. By day, I architect digital solutions and complex algorithms. By night, I chase photons from distant galaxies.</p>
              
              <div className="space-y-4">
                {[
                  { text: "Specialized in machine learning applications for astronomical data processing" },
                  { text: "Capturing deep-space objects through advanced astrophotography techniques" },
                  { text: "Developing computational tools for astronomical image processing and analysis" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    whileHover={{ x: 10 }}
                    className="flex items-start"
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-2 h-2 bg-stone-500 rounded-full" />
                    </div>
                    <div className="ml-3">
                      <p className="text-stone-300">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="mt-8"
              >
                <motion.a
                  href="/gallery"
                  whileHover={{ x: 10 }}
                  className="inline-flex items-center text-stone-500 hover:text-white transition duration-300"
                >
                  Download CV
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-2"
                  >
                    →
                  </motion.span>
                </motion.a>
              </motion.div>
            
            </div>
          </div>
        </div>
      </section>
 {/* Projects Section */}
      <section id="projects" className="py-20 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold gradient-text"
              >
                Technical Projects
              </motion.h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '6rem' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1 bg-stone-500 mx-auto mt-4"
              />
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-4 text-stone-400 max-w-3xl mx-auto"
              >
                Where my engineering skills meet my passion for astronomy
              </motion.p>
            </div>
          </AnimatedSection>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "/src/assets/images/project1.jpg",
                title: "AstroStack",
                desc: "AI-powered astronomical image stacking software with advanced noise reduction algorithms",
                tags: ["Python", "TensorFlow", "OpenCV"]
              },
              {
                img: "/src/assets/images/project2.jpg",
                title: "CosmoDB",
                desc: "Distributed database for astronomical object classification and metadata",
                tags: ["MongoDB", "Node.js", "GraphQL"]
              },
              {
                img: "/src/assets/images/project3.jpg",
                title: "StarTracker",
                desc: "Mobile app for celestial object tracking with augmented reality overlay",
                tags: ["Flutter", "ARKit", "Firebase"]
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="bg-black rounded-lg overflow-hidden shadow-lg border border-stone-800 hover:border-stone-500 transition duration-300"
              >
                <div className="relative overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    src={project.img}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-stone-400 mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                        className="px-2 py-1 bg-stone-800 text-stone-300 text-xs rounded"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center text-stone-500 hover:text-white transition duration-300"
                  >
                    View Project <span className="ml-2">→</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border border-stone-500 text-stone-300 font-medium rounded-md hover:bg-black transition duration-300 inline-flex items-center"
            >
              View All Projects <span className="ml-2">→</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-3xl font-bold gradient-text"
              >
                Astrophotography Gallery
              </motion.h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '6rem' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1 bg-stone-500 mx-auto mt-4"
              />
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-4 text-stone-400 max-w-3xl mx-auto"
              >
                Capturing the beauty of the cosmos one exposure at a time
              </motion.p>
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((item, index) => (
              <ImageCard
                key={index}
                image={item.image}
                title={item.title}
                description={item.description}
                index={index}
              />
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <motion.a
              href="/gallery"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border border-stone-500 text-stone-300 font-medium rounded-md hover:bg-stone-900 transition duration-300 inline-flex items-center"
            >
              View Full Gallery <span className="ml-2">→</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Gears Section */}
      <section id="gears" className="py-20 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold gradient-text"
              >
                My Astrophotography Gear
              </motion.h2>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '6rem' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-1 bg-stone-500 mx-auto mt-4"
              />
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-4 text-stone-400 max-w-3xl mx-auto"
              >
                The tools I use to capture photons from across the universe
              </motion.p>
            </div>
          </AnimatedSection>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Telescope",
                desc: "William Optics RedCat 51 APO Refractor",
                spec1: "Aperture: 51mm",
                spec2: "Focal Length: 250mm"
              },
              {
                title: "Camera",
                desc: "ZWO ASI294MC Pro Cooled CMOS",
                spec1: "Sensor: 4/3\" CMOS",
                spec2: "Cooling: -45°C below ambient"
              },
              {
                title: "Mount",
                desc: "Sky-Watcher HEQ5 Pro",
                spec1: "Payload: 13.6kg",
                spec2: "Tracking: 0.5arcsec RMS"
              },
              {
                title: "Accessories",
                desc: "Various filters, guiders & adapters",
                spec1: "Narrowband: HA, OIII, SII",
                spec2: "Guiding: ASI120MM Mini"
              }
            ].map((gear, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateY: -20 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-black p-6 rounded-lg border border-stone-800 hover:border-stone-500 transition duration-300"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className="text-stone-500 mb-4"
                >
                  <div className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center">
                    <span className="text-2xl">⚙</span>
                  </div>
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{gear.title}</h3>
                <p className="text-stone-400">{gear.desc}</p>
                <div className="mt-4 pt-4 border-t border-stone-800">
                  <span className="text-sm text-stone-500 block">{gear.spec1}</span>
                  <span className="text-sm text-stone-500 block">{gear.spec2}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-black border-t border-b border-stone-800">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold gradient-text mb-6"
          >
            Want to collaborate on an astronomical project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-stone-400 mb-8"
          >
            I'm always interested in discussing space, technology, or potential collaborations
          </motion.p>
          <motion.a
            href="mailto:kevinanatta@gmail.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(87, 83, 78, 1)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-stone-700 text-white font-medium rounded-md transition duration-300 inline-flex items-center"
          >
            <span className="mr-3">✉</span> Send me a message
          </motion.a>
        </motion.div>
      </section>

      <style jsx>{`
        .gradient-text {
          background: linear-gradient(90deg, #fff, #a8a29e, #fff);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </>
  );
};

export default HomePage;