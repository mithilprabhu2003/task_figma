// components/ProfileCard.js
import Link from "next/link";
import Image from "next/image";

export default function ProfileCard({ profile }) {
  const { id, name, age, gender, pronouns, avatar } = profile;

  return (
    <Link
      href={`/profile/${id}`}
      className="group block w-80 rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-lg transition-shadow"
    >
      <div className="h-28 bg-[#f97316]"></div>

      <div className="relative flex justify-center">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2">
  <Image
    src={avatar}
    alt={`${name} avatar`}
    width={110}
    height={96}
    className="rounded-full"
    priority={false}
  />
</div>

      </div>

      <div className="pt-20 pb-8 px-6 text-center">
  <h3 className="profile-heading font-heading font-bold text-xl lg:text-2xl">
    {name}
  </h3>
  <p className="mt-0 text-sm text-black">{`${gender} | ${age} | ${pronouns}`}</p>
</div>

    </Link>
  );
}
