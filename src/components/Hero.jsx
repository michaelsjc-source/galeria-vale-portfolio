export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Arte em Cada Pincelada
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Quadros pintados à mão com técnicas tradicionais e paixão pela arte
          </p>
          <a
            href="#gallery"
            className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-800 transition"
          >
            Ver Galeria
          </a>
        </div>
      </div>
    </section>
  );
}
