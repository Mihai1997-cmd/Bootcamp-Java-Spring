import { Check } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Program() {
  const features = [
    'Construiești 2 aplicații Java Spring complete și profesionale',
    'Feedback personalizat one to one pentru fiecare linie de cod',
    'Pregătire intensivă pentru interviuri tehnice',
    'CV și LinkedIn optimizate pentru recrutori',
    'Acces la comunitate privată pentru suport continuu',
    'Sesiuni săptămânale de code review și Q&A',
    'Înveți best practices folosite în companii de top',
    'Portofoliu GitHub impresionant care te diferențiază',
  ];

  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
      <section
          id="program"
          ref={ref}
          className={[
            'py-20',
            'transition-all duration-700 ease-out will-change-transform',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
          ].join(' ')}
      >
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Programul în 60 de zile
          </h2>

          <p className="text-xl text-gray-600 mb-12 text-center">
            Un program structurat care te transformă din absolvent în candidat competitiv
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-gray-900 text-white flex items-center justify-center mt-1">
                    <Check className="w-4 h-4" />
                  </div>
                  <p className="text-lg text-gray-700">{feature}</p>
                </div>
            ))}
          </div>
        </div>
      </section>
  );
}
