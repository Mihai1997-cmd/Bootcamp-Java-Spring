import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import pozaProfesionala from '../assets/imagine_cod_java.png';

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
      <section
          ref={ref}
          className={[
            'max-w-6xl mx-auto px-6 py-20 md:py-32',
            'transition-all duration-700 ease-out will-change-transform',
            isVisible ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* TEXT */}
          <div
              className={[
                'space-y-8',
                'transition-all duration-700 ease-out',
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10',
              ].join(' ')}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Program Java Spring Boot
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Program intensiv pentru cei aflați la început sau în tranziție, care nu trec încă interviurile tehnice
            </p>

            <button
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Vreau detaliile programului
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* IMAGINE */}
          <div
              className={[
                'flex justify-center md:justify-end',
                'transition-all duration-700 ease-out delay-100',
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10',
              ].join(' ')}
          >
            <div className="w-100 h-100 bg-gray-200 flex items-center justify-center text-gray-500">
              <img
                  src={pozaProfesionala}
                  alt="Poză profesionistă"
                  className="w-100 h-100 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
  );
}