
import Image from "next/image";

export default function ProfileHeader() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 md:px-2 py-3 flex items-center justify-between">
        

        <div className="flex items-center gap-4">

          <Image
            src="/logo1.jpg"
            alt="Logo Left 1"
            width={200}   
            height={60}
            className="object-contain"
          />
         
        </div>

        <div className="flex items-center">
          <Image
            src="/PRME-image.png"
            alt="Logo Right 1"
            width={80}   
            height={40}
            className="object-contain"
          />
          <Image
            src="/aacsb_logo.png"
            alt="Logo Right 2"
            width={150}   
            height={50}
            className="object-contain"
          />
        </div>

      </div>
    </header>
  );
}
