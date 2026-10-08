/** Full-viewport frame for a responsive web page (no device chrome). */
export default function WebFrame({ children }: { children: React.ReactNode }) {
  return <div className="theme-kimi h-dvh w-full overflow-hidden bg-[#F7FAFB]">{children}</div>;
}
