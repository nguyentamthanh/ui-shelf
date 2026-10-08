/** Full-viewport frame for a responsive web page (no device chrome). */
export default function WebFrame({ children }: { children: React.ReactNode }) {
  return <div className="theme-lumora h-dvh w-full overflow-hidden bg-[#0A0A0A]">{children}</div>;
}
