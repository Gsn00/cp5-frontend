import "./App.css";
import Header from "./components/Header";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-gray-100 font-[League_Spartan] text-[#202020]">
      <Header />

      <h1 className="mt-20 text-center font-bold text-3xl">Produtos</h1>
      <section className="grid grid-cols-1 md:grid-cols-4 px-10 md:px-30 py-20 gap-5">
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </section>

      <Footer />
    </div>
  );
}

export default App;
