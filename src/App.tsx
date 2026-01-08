import Hero from './components/Hero';
import Problem from './components/Problem';
import Program from './components/Program';
import Projects from './components/Projects';
import Results from './components/Results';
import About from './components/About';
import Enrollment from './components/Enrollment';
import LeadForm from './components/LeadForm';
import Curriculum from "./components/Curriculum.tsx";
import Header from "./components/Header.tsx";

function App() {
    return (
        <div className="min-h-screen bg-paper text-gray-900">
            <Header/>
            <Hero/>
            <Problem/>
            <Program/>
            <Projects/>
            <Curriculum/>
            <Results/>
            <About/>
            <Enrollment/>
            <LeadForm/>
        </div>
    );
}

export default App;
