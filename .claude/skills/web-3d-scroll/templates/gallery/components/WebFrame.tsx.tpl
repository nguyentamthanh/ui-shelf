/** Full-viewport frame for a responsive web page (no device chrome). */
export default function WebFrame({ children }: { children: React.ReactNode }) {
  return <div className="theme-__SLUG__ h-dvh w-full overflow-hidden bg-[__BG__]">{children}</div>;
}
