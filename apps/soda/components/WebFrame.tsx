/** Full-viewport frame for a responsive web page (no device chrome). */
export default function WebFrame({ children }: { children: React.ReactNode }) {
  return <div className="theme-soda h-dvh w-full overflow-hidden bg-[#044E3B]">{children}</div>;
}
