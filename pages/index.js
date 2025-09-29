import { useEffect, useState } from "react";
import ProfileCard from "../components/profile/ProfileCard";
import Image from "next/image";

export default function Home() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch("/api/profiles");
        const data = await res.json();
        if (mounted) setProfiles(data);
      } catch (err) {
        console.error("Failed to fetch profiles", err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, []);

  return (
    <main className="min-h-screen bg-white py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold text-gray-800">
            <Image src="/logo1.jpg" alt="Logo 1" width={190} height={40} />
          </h1>
          <div className="flex gap-4 items-center">
            <Image src="/PRME-image.png" alt="Logo 1" width={80} height={70} />

            <Image
              src="/aacsb_logo.png"
              alt="Logo 2"
              width={120}
              height={100}
            />
          </div>
        </div>

        <section className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {profiles.map((p) => (
              <ProfileCard key={p.id} profile={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
