/** Full-viewport frame for a responsive web page (no device chrome). */
export default function WebFrame({ children }: { children: React.ReactNode }) {
  return <div className="theme-baseline h-dvh w-full overflow-hidden bg-[#0F2F63]">{children}</div>;
}
