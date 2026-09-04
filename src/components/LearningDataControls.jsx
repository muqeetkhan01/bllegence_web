"use client";

export function LearningStatus({ status }) {
  if (!status || status.type === "ready" || !status.message) return null;

  const isLoading = status.type === "loading";
  const isError = status.type === "error";

  return (
    <div
      className={`rounded-[20px] bg-white px-5 py-4 text-[14px] font-semibold shadow-sm ${
        isError ? "text-[#A7442F]" : "text-[#0B203F]"
      }`}
    >
      <div className="flex items-center gap-3">
        {isLoading ? (
          <span className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-[#F3E6DA] border-t-[#0B203F]" />
        ) : null}
        <span>{status.message}</span>
      </div>
    </div>
  );
}

export function ChildSelector({ childrenProfiles, selectedChildId, onChange }) {
  if (!childrenProfiles?.length) return null;

  return (
    <label className="inline-flex min-h-[44px] items-center gap-3 rounded-full border border-[#D8CFC7] bg-white px-4 text-[14px] font-[600] text-[#0B203F] shadow-sm">
      <span className="whitespace-nowrap">Viewing</span>
      <select
        value={selectedChildId}
        onChange={(event) => onChange(event.target.value)}
        className="max-w-[220px] bg-transparent text-[#0B203F] outline-none"
      >
        {childrenProfiles.map((child) => (
          <option key={child.id} value={child.id}>
            {child.fullName || child.name || child.email || "Student"}
          </option>
        ))}
      </select>
    </label>
  );
}
