import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemStatement from './components/ProblemStatement';
import Pipeline from './components/Pipeline';
import Results from './components/Results';
import HowToUse from './components/HowToUse';
import TechStack from './components/TechStack';
import FutureWork from './components/FutureWork';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0f1e' }}>
      <Navbar />
      <main>
        <Hero />
        <ProblemStatement />
        <Pipeline />
        <Results />
        <HowToUse />
        <TechStack />
        <FutureWork />
      </main>
      <Footer />
    </div>
  );
}

export default App;
