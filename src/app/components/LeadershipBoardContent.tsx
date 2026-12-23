import Image from "next/image";
import { Mail } from "lucide-react";
import type { Person } from "@/lib/directors";
import { PhotoPlaceholder, StudentDirectors } from "./StudentDirectors";

/* ─── Data ─── */

const MEDICAL_DIRECTORS: Person[] = [
  {
    name: "Angela Kang",
    title: "MD, MPH",
    photo:
      "https://res.cloudinary.com/ysm/image/upload/yms/prod/aaae988e-23b2-4b27-96f9-5f2f633d0320",
    email: "angela.kang@yale.edu",
  },
  {
    name: "Ami Marshall",
    title: "EdD, MSN, APRN, ANP-C",
    photo:
      "https://nursing.yale.edu/sites/default/files/styles/people_detail/public/2016_07_18_yale_nursing_marshall_lavitt-2r.jpg",
    email: "ami.marshall@yale.edu",
  },
  {
    name: "Elizabeth Roessler",
    title: "MMSc, PA-C",
    photo:
      "https://res.cloudinary.com/ysm/image/upload/yms/prod/a20eb1be-7070-4681-bc5f-6b12fe3c4c1b",
    email: "elizabeth.roessler@yale.edu",
  },
];

/* ─── Components ─── */

function DirectorCard({ person }: { person: Person }) {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.name}
          width={170}
          height={170}
          className="w-[140px] h-[140px] md:w-[170px] md:h-[170px] rounded-full object-cover"
        />
      ) : (
        <PhotoPlaceholder size="lg" />
      )}
      <div>
        <p className="font-['Poppins',sans-serif] font-bold text-[#00356b] text-[18px] md:text-[20px] inline-flex items-center gap-1.5">
          {person.name}
          {person.email && (
            <a
              href={`mailto:${person.email}`}
              title={person.email}
              className="text-[#00356b] hover:text-[#00356b] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          )}
        </p>
        {person.title && (
          <p className="font-['Poppins',sans-serif] text-[#00356b]/70 text-[14px] md:text-[16px] mt-1">
            {person.title}
          </p>
        )}
      </div>
    </div>
  );
}

/* ─── Main ─── */

export function LeadershipBoardContent() {
  return (
    <section className="bg-white w-full">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-10 md:py-14 lg:py-16">
        <div className="max-w-4xl mx-auto">
          {/* Intro */}
          <div className="mb-10 md:mb-14">
            <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed">
              HAVEN Free Clinic is led by a dedicated team of{" "}
              <span className="font-semibold">
                medical professionals
              </span>{" "}
              and{" "}
              <span className="font-semibold">
                student coordinators
              </span>{" "}
              committed to providing high-quality, compassionate
              healthcare to our community.
            </p>
          </div>

          {/* Medical Directors */}
          <div className="mb-10 md:mb-14">
            <h2 className="font-['Merriweather',serif] font-bold text-[#00356b] text-[22px] sm:text-[26px] md:text-[30px] lg:text-[34px] mb-10">
              Medical Directors
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-10 md:gap-16 lg:gap-20">
              {MEDICAL_DIRECTORS.map((director) => (
                <DirectorCard
                  key={director.name}
                  person={director}
                />
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[#00356b]/10 mb-10 md:mb-14" />

          {/* Student Coordinators heading */}
          <h2 className="font-['Merriweather',serif] font-bold text-[#00356b] text-[22px] sm:text-[26px] md:text-[30px] lg:text-[34px] mb-12">
            Student Directors
          </h2>

          {/* Department sections */}
          <StudentDirectors />
        </div>
      </div>
    </section>
  );
}
