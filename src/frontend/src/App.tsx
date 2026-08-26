import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import RulesSection from "./components/RulesSection";

const RULES_SECTIONS = [
  { id: "modo-pvp", title: "Modo PvP", description: "Regras de combate PvP" },
  { id: "airdrop", title: "Airdrop", description: "Regras dos airdrops" },
  {
    id: "dominacao-solo",
    title: "Dominação Solo",
    description: "Regras do modo Dominação Solo",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        {RULES_SECTIONS.map((section) => (
          <RulesSection
            key={section.id}
            id={section.id}
            title={section.title}
            description={section.description}
          />
        ))}
      </main>
      <Footer />
    </div>
  );
}

export default App;
