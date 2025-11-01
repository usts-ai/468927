import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import LiveMatches from '../components/LiveMatches';
import Features from '../components/Features';
import Stats from '../components/Stats';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Header />
      <Hero />
      <LiveMatches />
      <Features />
      <Stats />
      <Footer />
    </div>
  );
};

export default HomePage;
