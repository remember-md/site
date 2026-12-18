const styles = {
  primary:
    "bg-gradient-to-br from-[#7c3aed] to-[#4338ca] text-white shadow-lg shadow-violet-900/30 hover:brightness-110",
  secondary: "border border-white/15 bg-white/[0.03] text-zinc-100 hover:bg-white/[0.08]",
};

export default function ButtonLink({
  href,
  variant = "primary",
  external = false,
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition ${styles[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
