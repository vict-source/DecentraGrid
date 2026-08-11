interface CapabilityCardProps {
  number: string
  title: string
  description: string
}

function CapabilityCard({
  number,
  title,
  description,
}: CapabilityCardProps) {
  return (
    <div className="group border-t border-black/10 pt-6">

      <div className="flex items-start justify-between">

        <span className="text-xs font-medium tracking-[0.15em] text-gray-400">
          {number}
        </span>

        <span className="text-xs text-gray-400 transition-transform group-hover:translate-x-1">
          ↗
        </span>

      </div>

      <h3 className="mt-8 text-xl font-semibold tracking-tight">
        {title}
      </h3>

      <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
        {description}
      </p>

    </div>
  )
}

export default CapabilityCard