"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Phone, Voicemail, AlertTriangle } from "lucide-react";
import { CALLBACK_WINDOW, WALK_IN_CUTOFF } from "@/lib/site";

/* ─── Tabs ─── */

const TAB_KEYS = ["what-to-expect", "booking-cancelling"] as const;
type TabKey = (typeof TAB_KEYS)[number];

const TAB_LABELS: Record<TabKey, string> = {
  "what-to-expect": "What to Expect",
  "booking-cancelling": "Booking/Cancelling",
};

/* ─── Accordion ─── */

interface AccordionItemData {
  title: string;
  content: React.ReactNode;
}

const whatToExpectItems: AccordionItemData[] = [
  {
    title: "Before Your Visit",
    /* DRAFT — replace with final copy */
    content: (
      <ul className="list-disc pl-8 md:pl-12 space-y-2">
        <li>
          Prepare a list of all current medications, including dosages
        </li>
        <li>
          Write down any questions or concerns you want to discuss with
          your provider
        </li>
        <li>
          If you need language interpretation, please let us know when you
          call to schedule so we can arrange a translator
        </li>
      </ul>
    ),
  },
  {
    title: "During Your Visit",
    /* DRAFT — replace with final copy */
    content: (
      <ul className="list-disc pl-8 md:pl-12 space-y-2">
        <li>
          When you arrive, check in at the front desk on Floor 1 of the
          Yale Physicians Building at 800 Howard Avenue. Free parking is
          available in the Howard Avenue Garage, attached to the building
          at 790 Howard Ave
        </li>
        <li>
          You will complete a brief intake form and have your vitals taken
          (blood pressure, heart rate, temperature, and weight)
        </li>
        <li>
          A student clinician will meet with you first, followed by a
          supervising physician who will review your care
        </li>
        <li>
          Depending on your needs, you may also meet with our social
          services, pharmacy, or behavioral health teams
        </li>
        <li>
          Plan for several hours on a first visit, especially if it has
          been a long time since you last saw a primary care provider.
          Follow-up visits are usually shorter. We appreciate your
          patience as we work to provide thorough care
        </li>
      </ul>
    ),
  },
  {
    title: "After Your Visit",
    /* DRAFT — replace with final copy */
    content: (
      <ul className="list-disc pl-8 md:pl-12 space-y-2">
        <li>
          If medications are prescribed, they will typically be ready for
          pickup at the pharmacy we assigned you by the Wednesday after your
          visit
        </li>
        <li>
          Follow-up appointments can be scheduled before you leave or by
          calling (203) 200-0673
        </li>
        <li>
          Lab results will be reviewed by your care team and communicated
          to you at your next visit or by phone
        </li>
        <li>
          If you need referrals to specialists, our care coordination team
          will help arrange those appointments
        </li>
        <li>
          For urgent concerns between visits, call our clinic line and
          leave a message. A team member will return your call
        </li>
      </ul>
    ),
  },
  {
    title: "Common Misconceptions",
    /* DRAFT — replace with final copy */
    content: (
      <ul className="list-disc pl-8 md:pl-12 space-y-2">
        <li>
          <span className="font-medium">&quot;I need insurance to be seen.&quot;</span>{" "}
          HAVEN is for adults who have no health insurance at all. You do not
          need insurance to be seen here. But if you already have coverage,
          including HUSKY, you are not eligible and we will point you to a
          clinic that can see you
        </li>
        <li>
          <span className="font-medium">&quot;I need to be a U.S. citizen.&quot;</span>{" "}
          We welcome all patients regardless of immigration or
          citizenship status
        </li>
        <li>
          <span className="font-medium">&quot;Student-run means lower quality.&quot;</span>{" "}
          All care is supervised by licensed Yale physicians. Student
          clinicians work under direct attending oversight
        </li>
        <li>
          <span className="font-medium">&quot;I can only come once.&quot;</span>{" "}
          We encourage ongoing care. Many of our patients return
          regularly for chronic condition management and preventive visits
        </li>
        <li>
          <span className="font-medium">&quot;There is a fee I don&apos;t know about.&quot;</span>{" "}
          Your visit is free and there are no hidden fees. Medications are the
          one place you may be asked to pay. You cover anything priced under
          $25, and for medications at or above $25 we screen for your ability
          to pay and work with you on the cost. No one is ever denied a
          medication because they cannot pay
        </li>
      </ul>
    ),
  },
];

function AccordionItem({ item }: { item: AccordionItemData }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#00356b]/20">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-5 md:py-6 cursor-pointer text-left"
      >
        <span className="font-['Poppins',sans-serif] font-normal text-[#00356b] text-[18px] sm:text-[22px] md:text-[28px] lg:text-[32px] pr-4">
          {item.title}
        </span>
        <ChevronDown
          className={`w-6 h-6 md:w-9 md:h-9 lg:w-11 lg:h-11 shrink-0 text-black transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={2.5}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-[5000px] pb-6 visible" : "max-h-0 invisible"
        }`}
      >
        <div className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed">
          {item.content}
        </div>
      </div>
    </div>
  );
}

/* ─── Booking / Cancelling Tab ─── */

function BookingCancellingPanel() {
  return (
    <div className="space-y-10 md:space-y-14">
      {/* Book */}
      <div>
        <h3 className="font-['Merriweather',serif] font-semibold text-[#00356b] text-[20px] sm:text-[22px] md:text-[26px] lg:text-[28px] mb-4 md:mb-8">
          Book an Appointment
        </h3>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px]">
          To book an appointment, call us at (203) 200-0673 and leave a
          voicemail. Our clinic is not open at all hours, so please allow at
          least {CALLBACK_WINDOW} for a staff member to return your call. Please
          note that we only have appointments on Saturdays.
        </p>
      </div>

      {/* Walk-Ins */}
      <div>
        <h3 className="font-['Merriweather',serif] font-semibold text-[#00356b] text-[20px] sm:text-[22px] md:text-[26px] lg:text-[28px] mb-4 md:mb-8">
          Walk-Ins
        </h3>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px]">
          HAVEN Free Clinic offers both scheduled appointments and limited
          walk-in availability. Scheduled patients are always seen first.
          Walk-ins are welcome on a first come, first served basis, but are only
          accepted until {WALK_IN_CUTOFF}, after which we cannot guarantee availability
          for that day.
        </p>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px] mt-4">
          To secure your spot and reduce wait times, we encourage all patients
          to schedule an appointment in advance.
        </p>
      </div>

      {/* Cancel / Reschedule */}
      <div>
        <h3 className="font-['Merriweather',serif] font-semibold text-[#00356b] text-[20px] sm:text-[22px] md:text-[26px] lg:text-[28px] mb-4 md:mb-8">
          Reschedule or Cancel an Appointment
        </h3>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px]">
          We understand that life is unpredictable and that circumstances may
          sometimes prevent you from attending a scheduled appointment. If you
          are unable to attend for any reason, we ask that you let us know as
          soon as possible. You can reach us in either of the following ways:
        </p>
        <ul className="list-disc pl-8 md:pl-12 space-y-2 mt-4 font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px]">
          <li>
            Reply to the automated appointment reminder you receive before your
            visit
          </li>
          <li>Call us at (203) 200-0673 to speak with a staff member</li>
        </ul>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px] mt-4">
          Notifying us in advance allows us to offer your appointment slot to
          another patient in need.
        </p>
      </div>

      {/* No-Show Policy */}
      <div id="no-show-policy" className="scroll-mt-32">
        <h3 className="font-['Merriweather',serif] font-semibold text-[#00356b] text-[20px] sm:text-[22px] md:text-[26px] lg:text-[28px] mb-4 md:mb-8">
          No-Show Policy
        </h3>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px]">
          A no-show occurs when a patient misses a scheduled appointment without
          prior notice. This policy is designed to ensure we can continue
          serving all of our patients equitably and efficiently.
        </p>
        <div className="bg-[#00356b]/5 border-l-4 border-[#00356b] px-6 py-5 mt-5 max-w-[1000px]">
          <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] leading-relaxed">
            If you <span className="font-semibold">no-show 3 or more
            consecutive appointments</span>, we will be unable to reschedule
            future appointments at HAVEN Free Clinic. This policy exists to
            protect access to care for all patients on our waiting list.
          </p>
        </div>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px] mt-5">
          We strongly encourage you to reach out before missing an appointment.
          We are always happy to find a time that works better for you.
        </p>
      </div>

      {/* Different Schedule or Visit Format */}
      <div>
        <h3 className="font-['Merriweather',serif] font-semibold text-[#00356b] text-[20px] sm:text-[22px] md:text-[26px] lg:text-[28px] mb-4 md:mb-8">
          Need a Different Schedule or Visit Format?
        </h3>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px]">
          We recognize that our Saturday clinic hours and standard appointment
          length may not be the right fit for everyone. If you are unable to
          attend appointments on Saturdays, or if you prefer a shorter visit
          format, please let us know. We will work with you to connect you with
          one of our partner clinics that may be a better fit for your needs and
          schedule.
        </p>
        <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed max-w-[1000px] mt-4">
          Questions? Call us at (203) 200-0673. We&apos;re here to help.
        </p>
      </div>
    </div>
  );
}

/* ─── Main Component ─── */

/** Anchors that live inside the Booking/Cancelling panel. */
const BOOKING_ANCHORS = ["no-show-policy"];

export function VisitorGuideContent() {
  const [activeTab, setActiveTab] = useState<TabKey>("what-to-expect");
  /** Anchor we owe a scroll to once its panel has actually rendered. */
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(null);

  /*
   * /visitor-guide#no-show-policy is linked from the home page, the FAQ and
   * MyChart, but that id lives inside the Booking/Cancelling panel, which is
   * not mounted on load — the visitor landed on "What to Expect" with no scroll
   * and no policy text anywhere on the page. Switching the tab is only half the
   * fix: the scroll has to wait for the panel to exist, which is why the target
   * is parked in state and scrolled in a second effect. On a client-side
   * navigation the panel is not committed by the next animation frame, so doing
   * this in a requestAnimationFrame silently scrolled nothing.
   */
  useEffect(() => {
    function syncTabToHash() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id || !BOOKING_ANCHORS.includes(id)) return;
      setActiveTab("booking-cancelling");
      setPendingAnchor(id);
    }

    syncTabToHash();
    window.addEventListener("hashchange", syncTabToHash);
    return () => window.removeEventListener("hashchange", syncTabToHash);
  }, []);

  useEffect(() => {
    if (!pendingAnchor || activeTab !== "booking-cancelling") return;
    const el = document.getElementById(pendingAnchor);
    if (!el) return;
    el.scrollIntoView({ block: "start" });
    setPendingAnchor(null);
  }, [pendingAnchor, activeTab]);

  return (
    <section className="bg-white w-full">
      {/* ── Intro Block ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-16 md:pt-20 lg:pt-24 pb-10 md:pb-14">
        <div className="max-w-4xl mx-auto">
          <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed">
            Here is what a Saturday at HAVEN actually looks like: how to check
            in, how long to plan for, what happens during your appointment, and
            how to book or cancel one. If anything below is still unclear, call
            us at (203) 200-0673 and we will walk you through it.
          </p>
        </div>
      </div>

      {/* ── Tab Navigation ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <div role="tablist" className="flex items-center gap-2 sm:gap-4 md:gap-8 border-b border-[#00356b]/10">
            {TAB_KEYS.map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeTab === key}
                aria-controls={`tabpanel-${key}`}
                id={`tab-${key}`}
                onClick={() => setActiveTab(key)}
                className={`cursor-pointer pb-3 md:pb-4 font-['Poppins',sans-serif] text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] transition-colors whitespace-nowrap ${
                  activeTab === key
                    ? "text-[#00356b] border-b-[3px] border-[#00356b]"
                    : "text-[#6b7280] hover:text-[#00356b]"
                }`}
              >
                {TAB_LABELS[key]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tab Content ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-6 md:pt-10 pb-16 md:pb-20 lg:pb-24">
        <div className="max-w-4xl mx-auto">
          {activeTab === "what-to-expect" && (
            <div role="tabpanel" id="tabpanel-what-to-expect" aria-labelledby="tab-what-to-expect">
              {whatToExpectItems.map((item) => (
                <AccordionItem key={item.title} item={item} />
              ))}
            </div>
          )}

          {activeTab === "booking-cancelling" && (
            <div role="tabpanel" id="tabpanel-booking-cancelling" aria-labelledby="tab-booking-cancelling">
              <BookingCancellingPanel />
            </div>
          )}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="w-full h-px bg-[#00356b]/10" />
        </div>
      </div>

      {/* ── Triage Line ── */}
      <div
        id="triage-line"
        className="scroll-mt-32 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-12 md:py-16"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="w-12 h-12 rounded-full bg-[#00356b]/10 flex items-center justify-center shrink-0">
              <Voicemail className="w-6 h-6 text-[#00356b]" />
            </div>
            <h2 className="font-['Merriweather',serif] font-bold text-[#00356b] text-[22px] sm:text-[26px] md:text-[30px] lg:text-[34px]">
              Between-Visit Questions: Our Triage Line
            </h2>
          </div>
          <div className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed space-y-5">
            <p>
              HAVEN Free Clinic maintains a triage line for patients who have
              medical questions or concerns between clinic visits. The triage line
              is a monitored voicemail inbox. When you call, leave a message with
              your name, date of birth, a callback number, and a brief description
              of your concern.
            </p>
            <p>
              Our team monitors the line regularly and will do our best to get
              back to you the same day. Depending on the nature of your request,
              it may take <span className="font-semibold">1 to 2 business days</span>{" "}
              for a full response.
            </p>
          </div>

          <div className="bg-[#f7f9fc] border border-[#00356b]/10 p-6 md:p-7 mt-7">
            <h3 className="font-['Poppins',sans-serif] font-semibold text-[#00356b] text-[18px] md:text-[20px] mb-4">
              When leaving a voicemail, please include:
            </h3>
            <ul className="list-disc pl-6 space-y-2 font-['Poppins',sans-serif] text-black text-[15px] sm:text-[16px] md:text-[17px] leading-relaxed">
              <li>Your full name and date of birth</li>
              <li>A callback number where we can reach you</li>
              <li>A brief description of your question or concern</li>
            </ul>
            <a
              href="tel:2032000673"
              className="inline-flex items-center gap-2 bg-[#00356b] text-white font-['Poppins',sans-serif] font-semibold text-[15px] md:text-[16px] px-7 py-3.5 mt-6 hover:bg-[#00356b]/90 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call the Triage Line: (203) 200-0673
            </a>
          </div>

          <div className="bg-red-50 border border-red-200 p-6 md:p-7 mt-6 flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-700" />
            </div>
            <p className="font-['Poppins',sans-serif] font-medium text-red-800 text-[15px] sm:text-[16px] md:text-[18px] leading-relaxed">
              If you are experiencing a medical emergency, do not call the triage
              line. Call{" "}
              <a href="tel:911" className="underline font-bold">
                911
              </a>{" "}
              immediately or go to your nearest emergency room. The triage line is
              not staffed 24/7 and is not equipped to respond to emergencies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
