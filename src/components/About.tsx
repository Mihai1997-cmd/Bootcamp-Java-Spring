import { Award, Briefcase, Users, Mic } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  const credentials = [
    {
      icon: Briefcase,
      text: 'Peste 8 ani de experiență în dezvoltare Java și Spring Boot',
    },
    {
      icon: Award,
      text: 'Am lucrat în companii de top din industrie',
    },
    {
      icon: Users,
      text: 'Am luat zeci de interviuri tehnice pentru poziții de software developer',
    },
    {
      icon: Mic,
      text: 'Speaker la goTech World',
    },
  ];

  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
      <section
          ref={ref}
          className={[
            'bg-paper py-20',
            'transition-all duration-700 ease-out will-change-transform',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
          ].join(' ')}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">
            Despre mine
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* TEXT */}
            <div className="space-y-6">
              {credentials.map((credential, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 bg-gray-900 text-white flex items-center justify-center">
                      <credential.icon className="w-5 h-5" />
                    </div>
                    <p className="text-lg text-gray-700 leading-relaxed pt-1.5">
                      {credential.text}
                    </p>
                  </div>
              ))}

              <p className="text-gray-600 leading-relaxed pt-4">
                Știu exact ce caută companiile la un junior developer pentru că am fost de partea cealaltă a mesei. Am
                văzut sute de CV-uri și portofolii. Știu ce funcționează și ce nu.
              </p>
            </div>

            {/* IMAGINE */}
            <div
                className={[
                  'w-full bg-gray-200 rounded-xl overflow-hidden',
                  'transition-all duration-700 ease-out delay-150 will-change-transform',
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10',
                ].join(' ')}
            >
              <img
                  src="me.jpeg"
                  alt="Poza speaker la goTech"
                  className="w-full h-full object-contain rounded-xl bg-white"
              />
            </div>
          </div>
        </div>
      </section>
  );
}
