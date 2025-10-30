import React from 'react';
import { motion } from "motion/react";
import ImageCard from '../../ImageCard';
import { Link } from 'react-router-dom';

const AstroPhotoPage = () => {
  const astrophotos = [
    {
      image: "/src/assets/images/OrionNebula.png",
      title: "Orion Nebula",
      description: "1256 x 10s exposures\nSeestar S50\nBortle 7",
      link: "/gallery/astrophoto/orion_nebula"
    },
    {
      image: "/src/assets/images/background_hero.png",
      title: "Milky Way Core",
      description: "120 x 30s exposures\nStar tracker + Xiaomi 13T\nBortle 4",
      link: "/gallery/astrophoto/milky_way"
    },
    {
      image: "/src/assets/images/Dumbell.png",
      title: "Dumbell Nebula",
      description: "506 x 10s exposures\nSeestar S50\nBortle 7",
      link: "/gallery/astrophoto/dumbbell"
    },
    // Add more astrophotos...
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
          <h1 className="text-4xl font-bold gradient-text mb-6">Astrophotography</h1>
          <p className="text-xl text-stone-400 max-w-3xl mx-auto">
            Deep space objects captured through specialized equipment and techniques
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {astrophotos.map((photo, index) => (
            photo.link ? (
              <Link to={photo.link} key={index}>
                <ImageCard
                  {...photo}
                  index={index}
                />
              </Link>
            ) : (
              <ImageCard
                key={index}
                {...photo}
                index={index}
              />
            )
          ))}
        </div>
      </div>
    </div>
  );
};

export default AstroPhotoPage;
