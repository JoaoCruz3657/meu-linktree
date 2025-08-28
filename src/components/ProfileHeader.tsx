import Image from "next/image";

export function ProfileHeader() {
  return (
    <div className="flex flex-col items-center gap-3">
      <Image
        src="/avatar.jpeg"
        alt="Avatar"
        width={96}
        height={96}
        className="w-24 h-24 rounded-full border-4 border-purple-500 shadow-lg object-cover animate-float"
      />
      <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-purple-700 text-center">
        João Gabriel Oliveira Cruz
      </h1>
      <p className="text-gray-400 text-center">Alguns Links Meus :)</p>
    </div>
  );
}
