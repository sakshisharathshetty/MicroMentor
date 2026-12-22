
export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div
      className="flex items-center justify-center gap-3 py-6"
      role="status"
      aria-live="polite"
    >
      <div className="h-6 w-6 animate-spin rounded-full border-4 border-[#E5E7EB] border-t-[#2563EB]" />
      <span className="text-sm text-[#6B7280]">{text}</span>
    </div>
  );
}
