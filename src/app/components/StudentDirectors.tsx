"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Mail, User } from "lucide-react";
import { FALLBACK_DEPARTMENTS, type Department, type Person } from "@/lib/directors";
import { HUB_ORIGIN } from "@/lib/hub";

const DIRECTORS_URL = `${HUB_ORIGIN}/api/public/directors`;

/** Stop waiting and show the fallback list after this long. */
const TIMEOUT_MS = 8000;

/* ─── Parsing ─── */

/**
 * The Hub's board, or null on anything unexpected. As with the clinic schedule,
 * the likely failure is a web page from Vercel's challenge arriving where JSON
 * was expected, not a network error.
 */
function parseBoard(payload: unknown): Department[] | null {
  const { departments } = (payload ?? {}) as { departments?: unknown };
  // An empty board means no term is live in the Hub, not that nobody leads HAVEN.
  if (!Array.isArray(departments) || departments.length === 0) return null;

  const parsed: Department[] = [];
  for (const dept of departments) {
    const { code, name, directors } = (dept ?? {}) as Record<string, unknown>;
    if (typeof code !== "string" || typeof name !== "string" || !Array.isArray(directors)) {
      return null;
    }
    const members: Person[] = [];
    for (const director of directors) {
      const { name, email, photo } = (director ?? {}) as Record<string, unknown>;
      if (typeof name !== "string") return null;
      members.push({
        name,
        email: typeof email === "string" ? email : undefined,
        // A path on the Hub, never a full URL to somewhere else.
        photo:
          typeof photo === "string" && photo.startsWith("/api/public/")
            ? `${HUB_ORIGIN}${photo}`
            : undefined,
      });
    }
    parsed.push({ code, label: name, members });
  }

  // The Hub lists departments alphabetically; the executive directors lead.
  return [
    ...parsed.filter((d) => d.code === "EXEC"),
    ...parsed.filter((d) => d.code !== "EXEC"),
  ];
}

/* ─── Hook ─── */

/** The live board, the fallback if it cannot be loaded, or null while loading. */
function useDepartments(): Department[] | null {
  const [departments, setDepartments] = useState<Department[] | null>(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    fetch(DIRECTORS_URL, { signal: controller.signal, headers: { Accept: "application/json" } })
      .then(async (res) => (res.ok ? parseBoard(await res.json()) : null))
      .catch(() => null)
      .then((board) => {
        if (active) setDepartments(board ?? FALLBACK_DEPARTMENTS);
      })
      .finally(() => clearTimeout(timer));

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return departments;
}

/* ─── Sub-components ─── */

export function PhotoPlaceholder({
  size = "lg",
}: {
  size?: "lg" | "sm";
}) {
  const dim =
    size === "lg"
      ? "w-[140px] h-[140px] md:w-[170px] md:h-[170px]"
      : "w-[100px] h-[100px] md:w-[120px] md:h-[120px]";
  const iconSize =
    size === "lg"
      ? "w-10 h-10 md:w-12 md:h-12"
      : "w-7 h-7 md:w-8 md:h-8";
  return (
    <div
      className={`${dim} rounded-full bg-[#e8eef5] flex items-center justify-center shrink-0`}
    >
      <User className={`${iconSize} text-[#00356b]/40`} />
    </div>
  );
}

function MemberCard({ person }: { person: Person }) {
  // A photo can vanish between the list loading and the image loading, or be
  // blocked on its own, so a failed one falls back to the placeholder.
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <div className="flex flex-col items-center text-center gap-3">
      {person.photo && !photoFailed ? (
        <Image
          src={person.photo}
          alt={person.name}
          width={120}
          height={120}
          onError={() => setPhotoFailed(true)}
          className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] rounded-full object-cover"
        />
      ) : (
        <PhotoPlaceholder size="sm" />
      )}
      <p className="font-['Poppins',sans-serif] font-semibold text-[#00356b] text-[14px] md:text-[16px] leading-snug inline-flex items-center gap-1">
        {person.name}
        {person.email && (
          <a
            href={`mailto:${person.email}`}
            title={person.email}
            className="text-[#00356b] hover:text-[#00356b] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 shrink-0" />
          </a>
        )}
      </p>
    </div>
  );
}

function DepartmentSection({ dept }: { dept: Department }) {
  return (
    <div className="mb-12 md:mb-16">
      {/* Department header */}
      <div className="flex items-center gap-3 mb-8">
        <span className="font-['Poppins',sans-serif] font-bold text-white bg-[#00356b] px-3 py-1 text-[13px] md:text-[14px] tracking-wide">
          {dept.code}
        </span>
        <h3 className="font-['Merriweather',serif] font-bold text-[#00356b] text-[20px] md:text-[24px]">
          {dept.label}
        </h3>
      </div>

      {/* Members grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-8">
        {dept.members.map((member, i) => (
          <MemberCard key={`${member.name}-${i}`} person={member} />
        ))}
      </div>
    </div>
  );
}

function SkeletonSection() {
  return (
    <div className="mb-12 md:mb-16 animate-pulse">
      <div className="h-7 w-56 bg-[#00356b]/10 mb-8" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-6 gap-y-8">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex flex-col items-center gap-3">
            <div className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] rounded-full bg-[#00356b]/10" />
            <div className="h-4 w-24 bg-[#00356b]/10" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main ─── */

/** The current term's student directors, live from HAVEN Hub. */
export function StudentDirectors() {
  const departments = useDepartments();

  if (!departments) {
    return (
      <div role="status">
        <span className="sr-only">Loading student directors</span>
        {[0, 1, 2].map((i) => (
          <SkeletonSection key={i} />
        ))}
      </div>
    );
  }

  return (
    <>
      {departments.map((dept) => (
        <DepartmentSection key={dept.code} dept={dept} />
      ))}
    </>
  );
}
