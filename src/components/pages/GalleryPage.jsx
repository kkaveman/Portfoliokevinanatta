import React from 'react';
import { motion } from "motion/react";
import CategoryCard from '../CategoryCard';

const GalleryPage = () => {
  const categories = [
    {
      title: "Astrophotography",
      description: "Deep space objects, nebulae, galaxies and celestial events captured through specialized equipment",
      image: "/src/assets/images/background_hero.png",
      link: "/gallery/astrophoto",
      imageCount: 24
    },
    {
      title: "General Photography",
      description: "Landscapes, cityscapes, and nature photography captured during my travels",
      image: "/src/assets/images/meandgalaxy.jpg",
      link: "/gallery/photo",
      imageCount: 16
    }
  ];

  return (
    <div className="min-h-screen bg-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold gradient-text mb-6">Photography Gallery</h1>
          <p className="text-xl text-stone-400 max-w-3xl mx-auto">
            Explore my visual journey through space and Earth
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              {...category}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;