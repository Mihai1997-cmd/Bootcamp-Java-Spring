import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Curriculum() {
    const weeks = [
        { title: 'Sedinta 1', desc: 'Setup Java, Maven, IntelliJ, GitHub, MySQL + structură de proiect.' },
        { title: 'Sedinta 2', desc: 'Prima aplicație Spring clasică cu CRUD, DTO și bază de date.' },
        { title: 'Sedinta 3', desc: 'Lambda, SOLID, refactoring și teste unitare JUnit.' },
        { title: 'Sedinta 4', desc: 'Construirea portofoliului GitHub + optimizarea CV-ului și LinkedIn-ului.' },
        { title: 'Sedinta 5', desc: 'Simulări de interviu tehnic și HR cu feedback real.' },
        { title: 'Sedinta 6', desc: 'A doua aplicație avansată: microservicii, Spring WebFlux și backpressure.' },
        { title: 'Sedinta 7', desc: 'Kafka, arhitectura event-driven, integrare NoSQL și optimizări de performanță.' },
        { title: 'Sedinta 8', desc: 'Interviuri tehnice reale + plan de carieră personalizat.' },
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
            <div className="max-w-5xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
                    Programa completă în 8 săptămâni
                </h2>

                <p className="text-xl text-gray-600 text-center mb-16">
                    Transformare accelerată de la zero la job-ready
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    {weeks.map((item, index) => (
                        <div
                            key={index}
                            style={
                                isVisible
                                    ? { animationDelay: `${index * 80}ms` }
                                    : undefined
                            }
                            className={[
                                'bg-white border border-gray-200 p-8 rounded-2xl shadow-sm',
                                // hover INSTANT (fără delay)
                                'transition-all duration-300 ease-out will-change-transform',
                                'hover:border-gray-300 hover:shadow-lg hover:-translate-y-1',
                                // intrare: folosim animație, nu transition-delay
                                isVisible ? 'reveal-fade-up' : 'opacity-0 translate-y-6',
                            ].join(' ')}
                        >
                            <div className="flex items-start gap-4">
                                <div
                                    className="flex-none w-12 aspect-square rounded-full bg-gray-900 text-white
                             flex items-center justify-center text-xl font-bold tabular-nums shadow"
                                >
                                    {index + 1}
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
