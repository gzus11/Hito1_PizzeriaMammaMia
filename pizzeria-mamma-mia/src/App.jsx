import Navbar from "./components/navbar";
import Home from "./components/home";
import Footer from "./components/footer";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Barra de navegación superior */}
      <Navbar />

      {/* Contenido principal (Header + Grilla de Pizzas) */}
      <main className="flex-grow-1">
        <Home />
      </main>

      {/* Pie de página */}
      <Footer />
    </div>
  );
}

export default App;