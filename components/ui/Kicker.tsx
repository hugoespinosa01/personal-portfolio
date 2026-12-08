export default function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-6 text-[16px] leading-[1.1] font-semibold tracking-[0.04em] uppercase md:text-[18px] ${className}`}>{children}</p>
  );
}
