"use client";

export default function StatusNotice({ type = "info", children }) {
  if (!children) return null;

  const styles = {
    info: "border-[#E4D7CA] bg-[#FFF8F2] text-[#6E625B]",
    loading: "border-[#D9C7B7] bg-[#FFF8F2] text-[#A76B3C]",
    success: "border-[#BFE7CE] bg-[#E9F7EF] text-[#23764D]",
    error: "border-[#F1C8BC] bg-[#FFF0EC] text-[#A7442F]",
  };

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={`mt-4 flex min-h-11 items-center gap-3 rounded-[16px] border px-4 py-3 text-[13px] font-semibold leading-5 ${styles[type]}`}
    >
      {type === "loading" ? (
        <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#D9C7B7] border-t-[#A76B3C]" />
      ) : null}
      {type === "success" ? (
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#23764D] text-[10px] text-white">
          ✓
        </span>
      ) : null}
      {type === "error" ? (
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#A7442F] text-[10px] text-white">
          !
        </span>
      ) : null}
      <span>{children}</span>
    </div>
  );
}
