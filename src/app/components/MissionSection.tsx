import { MISSION_GOALS, MISSION_INTRO } from "@/lib/site";

export function MissionSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-['Merriweather',serif] font-bold text-[#00356b] text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] mb-6 md:mb-8">
            Our Mission
          </h2>
          <div className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed">
            <p className="mb-5">{MISSION_INTRO}</p>
            <ol className="list-decimal pl-6 md:pl-8 space-y-4 marker:font-semibold marker:text-[#00356b]">
              {MISSION_GOALS.map((goal) => (
                <li key={goal} className="pl-1">
                  {goal}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
