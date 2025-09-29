// components/profile/ProjectCard.js
import Image from "next/image";

export default function ProjectCard({ img, title }) {
  return (
    <div className="flex flex-col">
      <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-md">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      <h3 className="mt-3 text-base font-bold text-gray-800">{title}</h3>
    </div>
  );
}
