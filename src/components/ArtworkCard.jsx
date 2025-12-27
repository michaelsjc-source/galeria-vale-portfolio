import { useState } from 'react';

export default function ArtworkCard({ artwork, onClick }) {
  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-xl"
      onClick={() => onClick(artwork)}
    >
      <div className="aspect-w-4 aspect-h-3 bg-gray-200">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-64 object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {artwork.title}
        </h3>
        <p className="text-sm text-gray-600 mb-1">
          <span className="font-medium">Técnica:</span> {artwork.technique}
        </p>
        <p className="text-sm text-gray-600 mb-2">
          <span className="font-medium">Dimensões:</span> {artwork.dimensions}
        </p>
        <p className="text-lg font-bold text-gray-900">
          {artwork.price}
        </p>
      </div>
    </div>
  );
}
