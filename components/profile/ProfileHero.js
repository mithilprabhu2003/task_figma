// components/profile/ProfileHero.js
import Image from "next/image";
import {
  EnvelopeIcon,
  PhoneIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/solid";

export default function ProfileHero({ profile }) {
  return (
    <section className="w-full">
      <div className="relative">
        <div className="bg-[linear-gradient(90deg,var(--accent-1),var(--accent-2))] h-45 relative">
          <div className="max-w-6xl mx-auto px-4 md:px-6 h-full flex items-end justify-between pb-7">
            <div className="flex items-center gap-6 text-white text-sm">
              <div className="flex items-center gap-2">
                <EnvelopeIcon className="w-5 h-5 text-white" />
                <span className="font-medium">Email</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon className="w-5 h-5 text-white" />
                <span className="font-medium">Phone</span>
              </div>
            </div>


            <div>
              <button className="flex items-center gap-2 bg-transparent text-white px-5 py-2 rounded-full font-semibold border border-white shadow-sm hover:bg-white hover:text-[var(--accent-1)] transition">
                <ArrowDownTrayIcon className="w-5 h-5 text-white" />
                Download My Resume
              </button>
            </div>
          </div>


          <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 translate-y-1/2">
            <div className="relative w-44 h-44">

              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-48 h-24 rounded-t-full border-2 border-white"></div>

              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                className="rounded-full object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>


      <div className="pt-28 text-center px-4 md:px-0">
        <h1 className="font-heading text-3xl md:text-4xl font-bold">
          {profile.name}
        </h1>
        <p className="text-black mt-2 font-bold">{`${profile.gender} | ${profile.age} | ${profile.pronouns}`}</p>


        <div className="mt-6 flex justify-center">
          <button className="flex items-center gap-3 px-6 py-3 rounded-full bg-[#FF8B3B] text-white font-semibold shadow-md hover:bg-[#ff6f00] transition">

            <div className="w-6 h-6 flex items-center justify-center bg-white rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="#FF8B3B"
                viewBox="0 0 24 24"
                className="w-4 h-4 ml-0.5"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            Watch my Visual Resume Now
          </button>
        </div>

      
<div className="mt-10 flex justify-center">
  <div className="flex justify-between items-center bg-white rounded-2xl border border-gray-200 shadow-sm px-8 py-4 w-full max-w-6xl">
    {[
      "Core Skills & Technical Proficiencies",
      "Professional Journey & Internship Roles",
      "Case Insights & Key Projects",
      "Learning & Academic Milestones",
      "Endorsements from Mentors & Peers",
    ].map((item, idx) => (
      <div key={idx} className="text-gray-700 font-semibold text-center flex-1 px-4">
        {item}
      </div>
    ))}
  </div>
</div>

<section className="max-w-4xl mx-auto px-6 mt-12 text-center">
  <p className="text-gray-700 leading-relaxed mb-6">
    I am Saksham Arora, a 25-year-old MBA candidate at TAPMI, Bengaluru (2024–2026), 
    with a BTech in Electronics & Communication (CGPA 7.95). I bring 35 months of experience, 
    including boosting system scalability by 30% and earning the Rise Insta Award at Infosys 
    for enhancing backend efficiency by 25%.
  </p>
  <p className="text-gray-700 leading-relaxed">
    I have developed Python-based analytics tools during internships and drove a 20% rise in 
    donations through strategic social media campaigns. Certified in SQL, Python, Java, and IoT, 
    I have also delivered impactful projects like a ReactJS prototype for accessibility and 
    a QR-based attendance system. My achievements in national contests showcase both my 
    technical expertise and creative problem-solving.
  </p>
</section>


<section className="max-w-6xl mx-auto px-6 mt-12">
  <div className="flex justify-center flex-wrap gap-10 opacity-40">
    <Image src="/ps1].png" alt="Photoshop" width={100} height={80} />
    <Image src="/js.png" alt="JavaScript" width={100} height={80} />
    <Image src="/css.png" alt="CSS" width={100} height={80} />
    <Image src="/html.png" alt="HTML" width={100} height={80} />
    <Image src="/python.png" alt="Python" width={100} height={80} />
    <Image src="/excel.png" alt="Excel" width={100} height={80} />
    <Image src="/word.png" alt="Word" width={100} height={80} />
    <Image src="/power.png" alt="PowerPoint" width={100} height={80} />
  </div>
</section>


      </div>
    </section>
  );
}
