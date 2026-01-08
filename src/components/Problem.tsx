import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Problem() {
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
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            De ce nu reușești să treci interviurile?
          </h2>

          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              Știi teoria Java și Spring Boot, ai terminat tutoriale și cursuri online, dar când vine vorba de interviuri
              tehnice, nu reușești să treci de etapa tehnică.
            </p>

            <p>
              Problema nu e că nu ai învățat destul. Problema e că{' '}
              <strong>nu ai experiență practică cu aplicații reale</strong> și nu știi ce caută exact companiile la un
              junior developer.
            </p>

            <p>
              Portofoliul tău conține proiecte simple din tutoriale. Nu ai primit niciodată feedback constructiv de la
              cineva cu experiență. Nu știi cum să-ți structurezi codul ca în producție.
            </p>

            <p>
              Și mai grav: <strong>nimeni nu te-a pregătit pentru întrebările tehnice</strong> care apar în interviu și
              pentru mentalitatea pe care companiile o caută.
            </p>
          </div>
        </div>
      </section>
  );
}
