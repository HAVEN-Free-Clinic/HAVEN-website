import { DFA_URL, SITE_CREDITS } from "@/lib/credits";

export function CreditsContent() {
  return (
    <section className="bg-white w-full">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-['Merriweather',serif] font-bold text-[#00356b] text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] mb-6 md:mb-8">
            With Gratitude
          </h2>
          <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed mb-8 md:mb-10">
            HAVEN Free Clinic thanks the people who created this website for our
            patients and community.
          </p>

          <ul className="notranslate grid grid-cols-1 sm:grid-cols-2 sm:gap-x-12 border-t border-[#00356b]/10 mb-8 md:mb-10">
            {SITE_CREDITS.map((name) => (
              <li
                key={name}
                className="font-['Merriweather',serif] text-[#00356b] text-[18px] md:text-[20px] border-b border-[#00356b]/10 py-4 md:py-5"
              >
                {name}
              </li>
            ))}
          </ul>

          <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed">
            Designed in collaboration with the students of{" "}
            <a
              href={DFA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00356b] font-semibold underline hover:no-underline"
            >
              Design for America at Yale
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
