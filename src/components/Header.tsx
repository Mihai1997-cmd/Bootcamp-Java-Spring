import { ArrowRight } from 'lucide-react';
import logo from '../assets/java_mentor_final.png';

export default function Header() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-gray-200">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex items-center justify-between h-16">
                    {/* LOGO */}
                    <div
                        onClick={scrollToTop}
                        className="flex items-center gap-3 cursor-pointer"
                    >
                        <img
                            src={logo}
                            alt="Java Mentor"
                            className="h-8 w-auto"
                        />
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="flex items-center gap-10">
                        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                            <button onClick={scrollToTop} className="hover:text-gray-900">
                                Home
                            </button>

                            <button onClick={() => scrollToSection('program')} className="hover:text-gray-900">
                                Program
                            </button>

                            <button onClick={() => scrollToSection('projects')} className="hover:text-gray-900">
                                Proiecte
                            </button>
                        </nav>

                        <button
                            onClick={() => scrollToSection('lead-form')}
                            className="inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5
                         font-medium hover:bg-gray-800 transition-colors"
                        >
                            Aplică acum
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
