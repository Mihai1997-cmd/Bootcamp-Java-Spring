import { FileText, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Enrollment() {
  const steps = [
    {
      number: '1',
      icon: FileText,
      title: 'Completezi formularul',
      description: 'Îmi lași datele tale de contact și câteva informații despre tine',
    },
    {
      number: '2',
      icon: MessageCircle,
      title: 'Discutăm',
      description: 'Avem o discuție să văd dacă programul e potrivit pentru nivelul tău',
    },
    {
      number: '3',
      icon: CheckCircle2,
      title: 'Te înscrii',
      description: 'Dacă e match, te înscrii și începem imediat să lucrăm',
    },
  ];

  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
      <section
          ref={ref}
          className={[
            'bg-paperSoft py-20',
            'transition-all duration-700 ease-out will-change-transform',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
          ].join(' ')}
      >
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Cum funcționează înscrierea
          </h2>

          <p className="text-xl text-gray-600 mb-16 text-center">
            Proces simplu în 3 pași
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((step, index) => (
                <div
                    key={index}
                    className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
                >
                  <div
                      className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center
                           text-3xl font-bold text-white
                           bg-gradient-to-br from-gray-900 to-gray-700 shadow-lg"
                  >
                    {step.number}
                  </div>

                  <step.icon className="w-10 h-10 mx-auto mb-4 text-gray-900" />

                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
            ))}
          </div>
        </div>
      </section>
  );
}
