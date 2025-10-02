"use client";

import React from "react";

type CardProps = {
  title: string;
  description?: string;
  image?: string;
  price?: number;
};

const Card: React.FC<CardProps> = ({ title, description, image, price }) => {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 text-center">
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover rounded-md mb-4"
        />
      )}
      <h3 className="font-bold text-lg">{title}</h3>
      {description && <p className="text-gray-600 mt-2">{description}</p>}
      {price && <p className="text-pink-600 font-semibold mt-2">${price}</p>}
    </div>
  );
};

export default Card;
