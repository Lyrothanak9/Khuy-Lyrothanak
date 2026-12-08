import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import bgScreen from "./assets/image_screen.avif";

function App() {
  return (
    <div className="relative min-h-screen text-white selection:bg-amber-300/30 selection:text-white">
      {/* Fixed Full-Viewport Wallpaper Stage (mobile & desktop safe without background-attachment jank) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        <img
          src={bgScreen}
          alt=""
          className="h-full w-full scale-[1.03] object-cover object-center brightness-[0.92] contrast-[1.04] saturate-[1.08]"
        />
        {/* Balanced optical scrim so Liquid Glass panels stay legible across bright sunset sky & dark mountain peaks */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/38 via-slate-950/24 to-slate-950/58" />
        {/* Soft ambient harmonic glows matching the sunset amber and twilight mountain slate */}
        <div className="absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-amber-400/15 blur-[120px]" />
        <div className="absolute bottom-0 right-1/5 h-96 w-96 rounded-full bg-sky-400/10 blur-[130px]" />
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-24 pb-16 sm:px-6 sm:pt-28 md:pt-32 lg:px-8">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
