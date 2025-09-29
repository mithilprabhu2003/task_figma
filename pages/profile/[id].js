// pages/profile/[id].js
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ProfileHeader from "../../components/profile/ProfileHeader";
import ProfileHero from "../../components/profile/ProfileHero";
import ProjectCard from "../../components/profile/ProjectCard";
import Image from "next/image";
import { FaYoutube } from "react-icons/fa";
import {
  ArrowDownTrayIcon,
  EnvelopeIcon,
  PhoneIcon,
} from "@heroicons/react/24/solid";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function ProfileDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("case-studies"); // or 'projects'

  useEffect(() => {
    if (!id) return;
    fetch(`/api/profiles/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  if (!profile)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Profile not found
      </div>
    );

  // logos in public/
  const logosLeft = ["/logo1.jpg"];
  const logosRight = ["/PRME-image.png", "/aacsb_logo.png"];

  return (
    <main className="min-h-screen bg-white">
      {/* White navbar area with logos */}
      <ProfileHeader logosLeft={logosLeft} logosRight={logosRight} />

      {/* Orange band + arc + avatar + name/pills */}
      <ProfileHero profile={profile} />

      {/* About block (edge-to-edge content area if you prefer) */}

      {/* Case Insights & Key Projects with toggle */}
      {/* Case Insights & Key Projects with toggle */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 mt-10">
        {/* 🔹 Heading + Toggle */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-3xl font-bold leading-tight">
            Case Insights & <br />
            Key Projects
          </h2>

          <div className="flex items-center gap-2 border rounded-full px-1 py-1 bg-gray-50">
            <button
              onClick={() => setTab("case-studies")}
              className={`px-4 py-1 rounded-full text-sm font-medium transition ${
                tab === "case-studies"
                  ? "bg-gray-800 text-white"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              Case Studies
            </button>
            <button
              onClick={() => setTab("projects")}
              className={`px-4 py-1 rounded-full text-sm font-medium transition ${
                tab === "projects"
                  ? "bg-gray-800 text-white"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
            >
              Projects
            </button>
          </div>
        </div>

        {/* 🔹 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ProjectCard img="/ondc.png" title="ONDC Case Study" />
          <ProjectCard img="/water.png" title="Jal Jeevan Mission Case Study" />
          <ProjectCard img="/type1.png" title="FinEasy Case Study" />
          {/* add more ProjectCard as needed */}
        </div>

        {/* 🔹 Pagination Controls */}
        <div className="flex items-center justify-between mt-6 px-4">
          {/* Left side: dots */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gray-400"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          </div>

          {/* Right side: arrows */}
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 flex items-center justify-center border rounded-full hover:bg-gray-100">
              &lt;
            </button>
            <button className="w-8 h-8 flex items-center justify-center border rounded-full hover:bg-gray-100">
              &gt;
            </button>
          </div>
        </div>
      </section>

      {/* Visual Resume — tuned spacing/size */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 mt-12">
        {/* Heading */}
        <h2 className="text-2xl font-bold text-center mb-6">Visual Resume</h2>

        {/* Video Container */}
        <div className="relative w-full h-[420px] md:h-[480px] bg-black rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/person.png"
            alt="Visual Resume"
            fill
            className="object-c"
          />

          {/* Overlay bottom-left (YouTube logo) */}
          {/* 🔹 Bottom-left YouTube logo + text */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <FaYoutube className="w-8 h-8 text-white" />
            <span className="text-white font-semibold text-lg">YouTube</span>
          </div>

          {/* Overlay bottom-right (Play button + Watch text) */}
          <div className="absolute bottom-4 right-4 flex items-center gap-3">
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/80 hover:bg-white shadow-md">
              {/* Play icon */}
              <svg
                className="w-5 h-5 text-gray-800"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <button className="px-4 py-2 rounded-full bg-white/80 text-gray-800 font-medium shadow hover:bg-white">
              Watch the Full Video
            </button>
          </div>
        </div>
      </section>

      {/* Small orange CTA (not full width) and contact links below (outside orange) */}
      {/* 🔶 Connect with section */}
      <section className="w-full bg-gray-100 py-12 mt-25">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          {/* Orange CTA block */}
          <div className="bg-[linear-gradient(90deg,var(--accent-1),var(--accent-2))] rounded-2xl p-8 text-center text-white">
            <h4 className="text-2xl font-semibold">
              Connect with {profile.name}
            </h4>
            <div className="mt-4 flex justify-center">
              <button className="flex items-center gap-2 bg-white text-[var(--accent-1)] px-6 py-2 rounded-full font-medium shadow-md hover:shadow-lg transition">
                <ArrowDownTrayIcon className="w-5 h-5" />
                Download My Resume
              </button>
            </div>
          </div>

          {/* Contact links below */}
          <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-gray-700 text-sm gap-6">
            {/* Left: Email + Phone */}
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <EnvelopeIcon className="w-4 h-4" />
                <span>Email</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon className="w-4 h-4" />
                <span>Phone</span>
              </div>
            </div>

            {/* Right: GitHub + LinkedIn */}
            <div className="flex gap-4">
              <button className="flex items-center gap-2 border px-3 py-1 rounded-full hover:bg-gray-50">
                <FaGithub className="w-4 h-4" /> GitHub
              </button>
              <button className="flex items-center gap-2 border px-3 py-1 rounded-full hover:bg-gray-50">
                <FaLinkedin className="w-4 h-4" /> LinkedIn
              </button>
            </div>
          </div>

          {/* Subtle divider line */}
          <div className="w-full h-px bg-gray-300 mt-8"></div>
        </div>
      </section>

      {/* 🔹 Footer */}
      <footer className="bg-gray-100 py-6">
        <div className="max-w-6xl mx-auto px-4 md:px-6 text-center text-gray-500 text-sm">
          ® 2024 MAHE B&apos;LRU
        </div>
      </footer>

      {/* Footer */}
    </main>
  );
}
