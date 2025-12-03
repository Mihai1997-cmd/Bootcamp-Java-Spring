export default function Curriculum() {
    const weeks = [
        {title: "Săptămâna 1", desc: "Setup Java, Maven, IntelliJ, GitHub, MySQL + structură de proiect."},
        {title: "Săptămâna 2", desc: "Prima aplicație Spring clasică cu CRUD, DTO și bază de date."},
        {title: "Săptămâna 3", desc: "Lambda, SOLID, refactoring și teste unitare JUnit."},
        {title: "Săptămâna 4", desc: "Construirea portofoliului GitHub + optimizarea CV-ului și LinkedIn-ului."},
        {title: "Săptămâna 5", desc: "Simulări de interviu tehnic și HR cu feedback real."},
        {title: "Săptămâna 6", desc: "A doua aplicație avansată: microservicii, Spring WebFlux și backpressure."},
        {title: "Săptămâna 7", desc: "Kafka, arhitectura event-driven, integrare NoSQL și optimizări de performanță."},
        {title: "Săptămâna 8", desc: "Interviuri tehnice reale + plan de carieră personalizat."}
    ];

    return (
        <section className="py-24 bg-gradient-to-b from-white to-gray-50">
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
                            className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex-none w-12 aspect-square rounded-full bg-gray-900 text-white
                flex items-center justify-center text-xl font-bold tabular-nums shadow">
                                    {index + 1}
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
