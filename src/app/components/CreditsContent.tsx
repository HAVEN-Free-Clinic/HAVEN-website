export function CreditsContent() {
  return (
    <section className="bg-white w-full">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-['Merriweather',serif] font-bold text-[#00356b] text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] mb-6 md:mb-8">
            About This Website
          </h2>
          <p className="font-['Poppins',sans-serif] text-black text-[16px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-relaxed">
            This site was built under the leadership of Antigone Antonakakis,
            Jack Carney, and Melody Jiang, in collaboration with{" "}
            <a
              href="https://www.dfayale.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00356b] font-semibold underline hover:no-underline"
            >
              Design for America at Yale
            </a>
            , whose students shaped how it looks and how patients move through
            it. We are grateful for their work.
          </p>
        </div>
      </div>
    </section>
  );
}
