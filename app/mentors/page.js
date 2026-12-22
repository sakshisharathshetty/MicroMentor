"use client";

import { useMentors } from "@/context/MentorContext";
import MentorCard from "@/components/MentorCard";
import EmptyState from "@/components/EmptyState";

export default function MentorsPage() {
  const { mentors, search, setSearch } = useMentors();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Find a Mentor</h1>
      <input
        type="text"
        placeholder="Search name, company or subject…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mt-6 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2"
      />

      {mentors.length === 0 ? (
        <EmptyState title="No mentors found" message="Try another search." />
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mentors.map((m) => (
            <MentorCard key={m.id} mentor={m} />
          ))}
        </div>
      )}
    </div>
  );
}
