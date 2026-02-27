import ScrollVideo from "./components/ScrollVideo";
import ExperienceSection from "./components/ExperienceSection";

export default function App() {
  return (
    <main>
      <ScrollVideo />

      {/* The Experience — creative section between video and footer */}
      <ExperienceSection />

      {/* Footer */}
      <footer className="h-screen flex flex-col items-center justify-center bg-black text-white/30">
        <p className="text-sm tracking-widest uppercase">
          Altitude Rooftop Dining
        </p>
        <p className="mt-2 text-xs text-white/20">
          123 Skyline Boulevard &middot; Reservations: (555) 012-3456
        </p>
      </footer>
    </main>
  );
}
