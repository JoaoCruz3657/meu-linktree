import { ProfileHeader } from "@/components/ProfileHeader";
import { LinkCard } from "@/components/LinkCard";

export default function Home() {
  const links = [
    { title: "GitHub", url: "https://github.com/JoaoCruz3657" },
    { title: "LinkedIn", url: "https://www.linkedin.com/in/jo%C3%A3o-gabriel-383b5b244/" },
    { title: "Instagram", url: "https://www.instagram.com/imnot.cruz7" },
    { title: "Meu Blog", url: "https://seusite.com" },
  ];

  return (
    <>
      <ProfileHeader />
      <div className="w-full flex flex-col gap-4">
        {links.map((link, i) => (
          <LinkCard key={i} title={link.title} url={link.url} />
        ))}
      </div>
    </>
  );
}
