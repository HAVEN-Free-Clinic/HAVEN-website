import Link from "next/link";
import { CalendarX } from "lucide-react";

/*
 * The no-show policy itself is stated in the Visitor Guide (full version), the
 * FAQs, and MyChart. This section only points to it.
 */

export function AppointmentPolicy() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="w-full h-px bg-[#00356b]/10" />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="w-12 h-12 rounded-full bg-[#00356b]/10 flex items-center justify-center shrink-0">
              <CalendarX className="w-6 h-6 text-[#00356b]" />
            </div>
            <h2 className="font-['Merriweather',serif] font-bold text-[#00356b] text-[26px] sm:text-[30px] md:text-[34px] lg:text-[38px]">
              If you cannot make it, call us
            </h2>
          </div>

          <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed">
            Call us at{" "}
            <a
              href="tel:2032000673"
              className="text-[#00356b] font-semibold underline hover:no-underline"
            >
              (203) 200-0673
            </a>
            . Refer to our{" "}
            <Link
              href="/visitor-guide#no-show-policy"
              className="text-[#00356b] font-semibold underline hover:no-underline"
            >
              full no-show policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
