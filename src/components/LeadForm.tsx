import { useState } from 'react';
import { Send } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

export default function LeadForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        experience: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const { ref, isVisible } = useScrollAnimation(0.2);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await fetch(
                'https://script.google.com/macros/s/AKfycbzTRXt12j6q6o1TCAgvUNYpvGLIkmkza_w93nPy_PjSpyPg4_fgIWhWXz2Fc8i4V_o/exec',
                {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                }
            );

            // Google Ads conversion (fires after submit)
            // Note: with `no-cors`, you can't truly know if the backend accepted it,
            // but this will track the user action consistently.
            if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
                window.gtag('event', 'conversion', {
                    send_to: 'AW-17806621067/wrIyCNLc898bEIvz7apC',
                    value: 1.0,
                    currency: 'RON',
                });
            }

            setIsSubmitted(true);
            setFormData({ name: '', email: '', phone: '', experience: '' });

            setTimeout(() => setIsSubmitted(false), 3000);
        } catch (err) {
            console.error('Eroare la trimitere:', err);
            alert('A apărut o eroare. Încearcă din nou.');
        }

        setIsSubmitting(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <section id="lead-form" ref={ref} className="bg-gray-900 py-20">
            <div className="max-w-2xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Primește detaliile complete ale programului
                    </h2>
                    <p className="text-xl text-gray-300">
                        Completează formularul și îți trimit toate informațiile despre program
                    </p>
                </div>

                <div
                    className={[
                        'transition-all duration-700 ease-out will-change-transform',
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
                    ].join(' ')}
                >
                    {isSubmitted ? (
                        <div className="bg-white p-12 text-center">
                            <div className="w-16 h-16 bg-gray-900 text-white flex items-center justify-center mx-auto mb-4">
                                <Send className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Mulțumesc!</h3>
                            <p className="text-gray-600">
                                Vei primi detaliile programului în cel mai scurt timp.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 space-y-6">
                            {/* NUME */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-900 mb-2">
                                    Nume complet
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900"
                                    placeholder="Ionescu Andrei"
                                />
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900"
                                    placeholder="andrei@example.com"
                                />
                            </div>

                            {/* TELEFON */}
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                                    Telefon
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:border-gray-900"
                                    placeholder="0712345678"
                                />
                            </div>

                            {/* DROPDOWN EXPERIENȚĂ */}
                            <div>
                                <label
                                    htmlFor="experience"
                                    className="block text-sm font-medium text-gray-900 mb-2"
                                >
                                    Experiență Java
                                </label>
                                <select
                                    id="experience"
                                    name="experience"
                                    required
                                    value={formData.experience}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 border border-gray-300 text-gray-900 bg-white focus:outline-none focus:border-gray-900"
                                >
                                    <option value="">Selectează experiența...</option>
                                    <option value="<3">Mai puțin de 3 luni</option>
                                    <option value="3-6">3 - 6 luni</option>
                                    <option value="6-12">6 luni - 1 an</option>
                                    <option value=">12">Peste 1 an</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-gray-900 text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? 'Se trimite...' : 'Trimite-mi detaliile programului'}
                                {!isSubmitting && <Send className="w-5 h-5" />}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
