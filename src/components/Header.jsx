import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-800">
            Galeria Vale
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-gray-900 transition">
              Início
            </a>
            <a href="#gallery" className="text-gray-700 hover:text-gray-900 transition">
              Galeria
            </a>
            <a href="#about" className="text-gray-700 hover:text-gray-900 transition">
              Sobre
            </a>
            <a href="#contact" className="text-gray-700 hover:text-gray-900 transition">
              Contato
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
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
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <a
              href="#home"
              className="block py-2 text-gray-700 hover:text-gray-900 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </a>
            <a
              href="#gallery"
              className="block py-2 text-gray-700 hover:text-gray-900 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Galeria
            </a>
            <a
              href="#about"
              className="block py-2 text-gray-700 hover:text-gray-900 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre
            </a>
            <a
              href="#contact"
              className="block py-2 text-gray-700 hover:text-gray-900 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
