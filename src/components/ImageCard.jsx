import React from 'react';

const ImageCard = ({ image, title, description }) => {
  // Convert string with \n to array of lines
  const descriptionLines = description.split('\n');

  return (
    <div className="group relative overflow-hidden rounded-lg">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-64 object-cover transition duration-500 group-hover:scale-105" 
      />
      {/* Blurred overlay */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      >
        <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center p-4">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <div className="text-stone-300 mt-2">
              {descriptionLines.map((line, index) => (
                <React.Fragment key={index}>
                  {line}
                  {index < descriptionLines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
