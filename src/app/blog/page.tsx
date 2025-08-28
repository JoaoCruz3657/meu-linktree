import Link from "next/link";

export default function BlogPlaceholder() {
  return (
    <div className="min-h-screen text-white flex flex-col justify-center items-center px-4 relative">
      
      {/* Partículas de fundo */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        {/* Você pode reutilizar seu ParticlesBackground aqui */}
      </div>

      <h1 className="text-5xl font-bold mb-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-purple-700">
        🚧 Em Desenvolvimento
      </h1>

      <p className="text-gray-400 mb-6 text-center max-w-md">
        Este espaço será meu futuro blog! Enquanto isso, aproveite os links disponíveis na página principal.
      </p>

      <Link
        href="/"
        className="px-6 py-3 bg-purple-600 rounded-2xl hover:bg-purple-500 transition-all duration-200 shadow-lg text-lg font-medium"
      >
        Voltar para a Página Principal
      </Link>
    </div>
  );
}
