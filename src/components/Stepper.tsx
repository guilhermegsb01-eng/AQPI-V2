export function Stepper({ steps }: { steps: { title: string, description: string, icon: React.ReactNode }[] }) {
  return (
    <div className="space-y-8">
      {steps.map((step, index) => (
        <div key={index} className="flex gap-6 relative">
          {index !== steps.length - 1 && (
            <div className="absolute left-6 top-14 bottom-[-2rem] w-0.5 bg-[var(--color-aqpi-sage)]/30" />
          )}
          <div className="w-12 h-12 rounded-full bg-[var(--color-aqpi-gold)] text-[var(--color-aqpi-navy)] flex items-center justify-center flex-shrink-0 z-10 shadow-sm font-bold border-4 border-[var(--color-aqpi-cream)]">
            {step.icon || index + 1}
          </div>
          <div className="pt-2 pb-4">
            <h3 className="text-xl font-bold text-[var(--color-aqpi-navy)] mb-2">{step.title}</h3>
            <p className="text-[var(--color-aqpi-charcoal)] leading-relaxed">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
