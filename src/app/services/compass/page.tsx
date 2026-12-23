import type { Metadata } from "next";
import Link from "next/link";

/*
 * The Compass Program is hidden across the site until it is formalized. Its
 * page was live and linked, so the URL still has to resolve: this sends anyone
 * who follows an old link to Patient Navigation. See /impact for why this is a
 * meta refresh rather than redirect().
 *
 * noindex because the move is temporary: the page should drop out of search
 * without its history being folded into Patient Navigation for good.
 *
 * To bring Compass back: the page body is still in components/CompassContent
 * and the home page block in components/CompassSection. The links, FAQ entry
 * and cards that pointed here were removed in the commit that added this stub.
 */

export const metadata: Metadata = {
  title: "Patient Navigation",
  description: "This page is not currently available.",
  robots: { index: false, follow: true },
};

export default function CompassRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/services/patient-navigation" />
      <div className="max-w-[1400px] mx-auto px-6 py-24 text-center">
        <h1 className="font-['Poppins',sans-serif] font-medium text-[#00356b] text-[28px] md:text-[34px]">
          This page is not currently available
        </h1>
        <p className="font-['Poppins',sans-serif] text-[17px] mt-4">
          <Link
            href="/services/patient-navigation"
            className="text-[#00356b] underline"
          >
            Continue to Patient Navigation
          </Link>
        </p>
      </div>
    </>
  );
}
