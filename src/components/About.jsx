export default function About() {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            Sobre o Artista
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="order-2 md:order-1">
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Sou um artista apaixonado pela pintura à mão, dedicado a criar obras únicas que capturam a beleza e a emoção do mundo ao nosso redor. Cada pincelada é uma expressão da minha visão artística e do meu amor pela arte tradicional.
                </p>
                <p>
                  Com anos de experiência em diversas técnicas, incluindo óleo sobre tela, acrílica e técnicas mistas, busco constantemente evoluir meu trabalho e explorar novas formas de expressão artística.
                </p>
                <p>
                  Minhas obras são inspiradas pela natureza, pelas pessoas e pelas emoções que nos conectam. Cada quadro conta uma história e convida o observador a uma jornada de contemplação e descoberta.
                </p>
                <p className="font-semibold text-gray-900">
                  Todas as obras estão disponíveis para aquisição. Entre em contato para mais informações sobre encomendas personalizadas.
                </p>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <div className="rounded-lg overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80"
                  alt="Artista trabalhando"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
