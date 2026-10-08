/** Full-viewport frame for a responsive web page (no device chrome). */
export default function WebFrame({ children }: { children: React.ReactNode }) {
  return <div className="theme-tideline h-dvh w-full overflow-hidden bg-[#05070D]">{children}</div>;
}
