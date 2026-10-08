/** Full-viewport frame for a responsive web page (no device chrome). */
export default function WebFrame({ children }: { children: React.ReactNode }) {
  return <div className="theme-kibori h-dvh w-full overflow-hidden bg-[#0a0806]">{children}</div>;
}
