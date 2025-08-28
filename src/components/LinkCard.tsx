import Link from "next/link";

export function LinkCard({ title, url }: { title: string; url: string }) {
  const isInternal = url.startsWith("/");

  if (isInternal) {
    return (
      <Link
        href={url}
        className="w-full px-4 py-3 bg-gray-800 rounded-2xl flex justify-between items-center text-lg font-medium shadow-md hover:scale-105 hover:bg-gradient-to-r hover:from-purple-500 hover:to-purple-700 transition-all duration-200"
      >
        {title} <span>→</span>
      </Link>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full px-4 py-3 bg-gray-800 rounded-2xl text-center flex justify-between items-center text-lg font-medium shadow-md
                 hover:scale-105 hover:bg-gradient-to-r hover:from-purple-500 hover:to-purple-700 transition-all duration-200"
    >
      {title}
      <span>→</span>
    </a>
  );
}
