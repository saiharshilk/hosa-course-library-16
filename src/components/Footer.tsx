export function Footer({ className = "" }: { className?: string }) {
  return (
    <footer className={`px-5 py-8 text-center text-[13px] text-ink/70 ${className}`}>
      <p>An independent study tool, not affiliated with or endorsed by HOSA-Future Health Professionals.</p>
    </footer>
  );
}
