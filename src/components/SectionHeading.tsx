interface SectionHeadingProps {
  children: React.ReactNode
  eyebrow?: string
}

export function SectionHeading({ children, eyebrow }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <p className="mb-2 font-poppins text-xs font-medium uppercase tracking-[0.18em] text-brand dark:text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="font-poppins text-2xl font-bold uppercase tracking-[0.06em] text-charcoal dark:text-white sm:text-3xl">
        {children}
      </h2>
      <div className="mt-4 h-px w-16 bg-accent" />
    </div>
  )
}
