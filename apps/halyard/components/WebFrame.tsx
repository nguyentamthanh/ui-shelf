/** Full-viewport frame for a responsive web page (no device chrome). */
export default function WebFrame({ children }: { children: React.ReactNode }) {
  return <div className="theme-halyard h-dvh w-full overflow-hidden bg-[#0A0D12]">{children}</div>;
}
