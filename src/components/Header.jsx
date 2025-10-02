import { Menu } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [aberto, setAberto] = useState(false);

  function mudarMenu() {
    setAberto(!aberto);
  }
  return (
    <header className="bg-gray-800 px-5 md:px-30 py-5 flex justify-between text-white shadow-md">
      <h1 className="font-bold text-lg">LOJA ONLINE</h1>

      <div className="hidden md:flex gap-5">
        <a href="">Home</a>
        <a href="">Produtos</a>
        <a href="">Sobre Nós</a>
        <a href="">Contato</a>
      </div>
      <Menu onClick={() => mudarMenu()} className="flex md:hidden" />

      <div
        className={`absolute bg-gray-800 flex md:hidden flex-col py-5 w-full top-[68px] left-0 text-center gap-5 shadow-md ${
          aberto ? "flex" : "hidden"
        }`}
      >
        <a href="">Home</a>
        <a href="">Produtos</a>
        <a href="">Sobre Nós</a>
        <a href="">Contato</a>
      </div>
    </header>
  );
}
