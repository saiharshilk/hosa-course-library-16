import { NOT_AFFILIATED } from "@/components/ui";

export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer className={`px-5 py-8 text-center text-[13px] text-muted ${className}`}>
      <p>{NOT_AFFILIATED}</p>
    </footer>
  );
}
