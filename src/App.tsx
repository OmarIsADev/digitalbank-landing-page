import Articles from "./components/articles";
import Footer from "./components/footer";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import Why from "./components/why";

function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-svh">
        <Hero />
        <Why />
        <Articles />
      </main>
      <Footer />
    </>
  );
}

export default App;
