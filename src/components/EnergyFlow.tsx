import {
  Battery,
  Home,
  Network,
  Sun,
  Wind,
} from "lucide-react"

function EnergyFlow() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-[#e9ede7] p-6 sm:p-8">

      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(23,33,27,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(23,33,27,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative">

        <div className="mb-8 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
              System Model
            </p>

            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              Community microgrid
            </h3>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
            <span className="text-xs text-gray-600">
              Ready
            </span>
          </div>
        </div>

        {/* Generation */}
        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-2xl border border-black/10 bg-white/80 p-4 backdrop-blur">
            <Sun size={22} strokeWidth={1.7} />

            <p className="mt-5 text-sm font-medium">
              Solar PV
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Variable generation
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white/80 p-4 backdrop-blur">
            <Wind size={22} strokeWidth={1.7} />

            <p className="mt-5 text-sm font-medium">
              Wind
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Variable generation
            </p>
          </div>

        </div>

        {/* Energy management */}
        <div className="my-3 flex justify-center">
          <div className="h-8 w-px bg-black/20" />
        </div>

        <div className="rounded-2xl border border-black/15 bg-[#17211b] p-5 text-white">

          <div className="flex items-center gap-3">
            <Network size={22} strokeWidth={1.6} />

            <div>
              <p className="text-sm font-medium">
                Energy Management
              </p>

              <p className="mt-0.5 text-xs text-white/50">
                Generation · Storage · Demand
              </p>
            </div>
          </div>

        </div>

        {/* Storage + demand */}
        <div className="my-3 grid grid-cols-2 gap-3">

          <div className="flex justify-center">
            <div className="h-6 w-px bg-black/20" />
          </div>

          <div className="flex justify-center">
            <div className="h-6 w-px bg-black/20" />
          </div>

        </div>

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-2xl border border-black/10 bg-white/80 p-4">
            <Battery size={22} strokeWidth={1.7} />

            <p className="mt-5 text-sm font-medium">
              Battery
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Energy storage
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white/80 p-4">
            <Home size={22} strokeWidth={1.7} />

            <p className="mt-5 text-sm font-medium">
              Community
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Electricity demand
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default EnergyFlow