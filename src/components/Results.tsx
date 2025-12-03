import { Target, Briefcase, TrendingUp, Award } from 'lucide-react';

export default function Results() {
  const outcomes = [
    {
      icon: Target,
      title: 'Skill-uri demonstrabile',
      description: 'Știi să construiești aplicații Java Spring complete, nu doar să reproduci tutoriale'
    },
    {
      icon: Briefcase,
      title: 'Portofoliu puternic',
      description: 'Două aplicații reale pe GitHub care impresionează recrutori și angajatori'
    },
    {
      icon: TrendingUp,
      title: 'Încredere în interviu',
      description: 'Poți vorbi despre codul tău și să răspunzi la întrebări tehnice cu încredere'
    },
    {
      icon: Award,
      title: 'Pregătire completă',
      description: 'CV optimizat, profil LinkedIn profesional și mentalitate de developer'
    }
  ];

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
          Ce vei ști să faci după cele 60 de zile
        </h2>
        <p className="text-xl text-gray-600 mb-16 text-center">
          Transformarea ta de la „nu trec interviurile" la „sunt pregătit pentru primul job"
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {outcomes.map((outcome, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-900 text-white flex items-center justify-center">
                  <outcome.icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {outcome.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
