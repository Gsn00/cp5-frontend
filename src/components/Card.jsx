export default function Card() {
  return (
    <div className="flex flex-col text-center p-5 shadow-xl rounded-xl gap-5 bg-white">
      <img src="/imgs/foto1.jpg" alt="" />
      <h1 className="font-bold">Apple iPhone 16 Pro Max (512 GB)</h1>
      <button className="bg-gray-800 text-white p-2 rounded-md shadow-md cursor-pointer">
        Adicionar ao Carrinho
      </button>
    </div>
  );
}
