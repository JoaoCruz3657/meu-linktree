import "./globals.css";
import { ParticlesBackground } from "@/components/ParticlesBackground";

export const metadata = {
  title: "Eu Links",
  description: "Todos os meus links em um só lugar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gradient-to-b from-gray-900 to-black text-white min-h-screen relative overflow-hidden flex justify-center items-center">
        {/* Partículas de fundo */}
        <ParticlesBackground />

        {/* Overlay leve para profundidade */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black opacity-20 z-0"></div>

        {/* Conteúdo principal */}
        <main className="w-full max-w-md flex flex-col items-center gap-6 p-6 relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
