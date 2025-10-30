import React from 'react';

const AstroDescCard = ({ image, title, date, exposure, description, equipment,bortle,location }) => (
  <div className="flex flex-col mt-10 md:flex-row m-5 p-7 bg-black rounded-lg shadow-xl overflow-hidden border border-stone-800">
    <div className="md:w-1/2 mt-7 w-full flex items-center rounded-xl justify-center bg-stone-900">
      <img src={image} alt={title} className="object-cover rounded-xl w-full h-80 md:h-full" />
    </div>

    <div className="md:w-1/2 w-full p-8 flex flex-col justify-center">
      <h2 className="text-3xl font-bold gradient-text mb-2">{title}</h2>

       <p className="text-stone-300 mb-4 mt-4 ">{description}</p>
      <div className="text-stone-400 mb-2 text-sm">Date Taken: {date}</div>
      <div className="text-stone-400 mb-2 text-sm">Exposure: {exposure}</div>
      <div className="text-stone-400 mb-2 text-sm">Bortle: {bortle}</div>
      <div className="text-stone-400 mb-2 text-sm">Location: {location}</div>
      <div className="text-stone-400 text-sm">
        <span className="font-semibold">Equipment:</span> {equipment}
      </div>
     
      
    </div>
  </div>
);

export default AstroDescCard;
