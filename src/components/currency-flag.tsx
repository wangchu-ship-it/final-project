import { cn } from "@/lib/utils"

const FLAG_BY_CURRENCY: Record<string, { src: string; label: string }> = {
  EUR: { src: "https://flagcdn.com/eu.svg", label: "European Union" },
  AUD: { src: "https://flagcdn.com/au.svg", label: "Australia" },
  CAD: { src: "https://flagcdn.com/ca.svg", label: "Canada" },
  GBP: { src: "https://flagcdn.com/gb.svg", label: "United Kingdom" },
}

type CurrencyFlagProps = {
  code: string
  className?: string
}

export function CurrencyFlag({ code, className }: CurrencyFlagProps) {
  const flag = FLAG_BY_CURRENCY[code]

  if (!flag) return null

  return (
    <span
      className={cn(
        "inline-flex size-8 shrink-0 overflow-hidden rounded-full bg-muted ring-1 ring-black/5",
        className
      )}
      aria-hidden
    >
      <img
        src={flag.src}
        alt=""
        className="size-full object-cover"
        loading="lazy"
      />
    </span>
  )
}
