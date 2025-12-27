export default function ArtworkModal({ artwork, onClose }) {
  if (!artwork) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition z-10"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-auto"
          />
        </div>
        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {artwork.title}
          </h2>
          <div className="space-y-2 mb-4">
            <p className="text-gray-700">
              <span className="font-semibold">Técnica:</span> {artwork.technique}
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Dimensões:</span> {artwork.dimensions}
            </p>
            <p className="text-2xl font-bold text-gray-900 mt-4">
              {artwork.price}
            </p>
          </div>
          <p className="text-gray-600 leading-relaxed">
            {artwork.description}
          </p>
          <div className="mt-6">
            <a
              href="#contact"
              onClick={onClose}
              className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Entrar em Contato
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
