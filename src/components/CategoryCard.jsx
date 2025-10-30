import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from "motion/react";

const CategoryCard = ({ title, description, image, link, imageCount }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="relative group cursor-pointer"
    >
      <Link to={link} className="block">
        <div className="rounded-lg overflow-hidden bg-black border border-stone-800 hover:border-stone-500 transition-all duration-300">
          <div className="relative h-80 overflow-hidden">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-2xl font-bold text-white">{title}</h3>
              <span className="text-stone-400 text-sm">{imageCount} images</span>
            </div>
            <p className="text-stone-400">{description}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
