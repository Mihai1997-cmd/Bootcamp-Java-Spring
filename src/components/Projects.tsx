import { Code2, Database, Lock, CheckCircle, Layers, Settings } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Projects() {
  const projects = [
    {
      title: 'Proiect 1: REST API complet',
      description: 'Construiești un backend profesional cu toate features-urile esențiale',
      features: [
        { icon: Lock, text: 'Autentificare și autorizare cu JWT' },
        { icon: Database, text: 'Operații CRUD cu baze de date' },
        { icon: CheckCircle, text: 'Validări și error handling' },
        { icon: Code2, text: 'Documentare API cu Swagger' },
      ],
    },
    {
      title: 'Proiect 2: Aplicație enterprise modulară',
      description: 'O aplicație complexă care demonstrează skill-uri avansate',
      features: [
        { icon: Layers, text: 'Arhitectură multi-layered' },
        { icon: Database, text: 'Relații complexe între entități' },
        { icon: Settings, text: 'Integrări cu servicii externe' },
        { icon: Code2, text: 'Testing și best practices' },
      ],
    },
  ];

  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
      <section
          id="projects"
          ref={ref}
          className={[
            'bg-paperSoft py-20',
            'transition-all duration-700 ease-out',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
          ].join(' ')}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Ce aplicații construim împreună
          </h2>

          <p className="text-xl text-gray-600 mb-16 text-center">
            Două proiecte care demonstrează că știi să lucrezi cu Spring Boot în producție
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
                <div
                    key={index}
                    style={{ transitionDelay: `${index * 120}ms` }}
                    className={[
                      'bg-white p-8 border border-gray-200',
                      'transition-all duration-300 ease-out',
                      'hover:border-gray-300 hover:shadow-lg hover:-translate-y-1',
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
                    ].join(' ')}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-4">
                    {project.features.map((feature, idx) => (
                        <div key={idx} className="flex gap-3 items-start">
                          <feature.icon className="w-5 h-5 text-gray-900 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature.text}</span>
                        </div>
                    ))}
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>
  );
}
