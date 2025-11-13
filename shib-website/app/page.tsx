import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Ecosystem from "./components/Ecosystem";
import Developers from "./components/Developers";
import Community from "./components/Community";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Ecosystem />
      <Developers />
      <Community />
      <Footer />
    </div>
  );
}
