import React from 'react';
import { motion } from "motion/react";
import ImageCard from '../../ImageCard';

const PhotoPage = () => {
  const photos = [
    {
      image: "/src/assets/images/meandgalaxy.jpg",
      title: "Night Photography",
      description: "Star trails and landscapes"
    },
    // Add more general photos...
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
          <h1 className="text-4xl font-bold gradient-text mb-6">Photography</h1>
          <p className="text-xl text-stone-400 max-w-3xl mx-auto">
            Landscapes, cityscapes, and nature photography
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <ImageCard
              key={index}
              {...photo}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoPage;
