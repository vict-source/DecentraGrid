import { Battery, Gauge, Sun, Wind } from "lucide-react"

interface SimulationControlsProps {
  solarFactor: number
  windFactor: number
  demandFactor: number
  batteryCapacity: number
  onSolarChange: (value: number) => void
  onWindChange: (value: number) => void
  onDemandChange: (value: number) => void
  onBatteryChange: (value: number) => void
}

function SimulationControls({
  solarFactor,
  windFactor,
  demandFactor,
  batteryCapacity,
  onSolarChange,
  onWindChange,
  onDemandChange,
  onBatteryChange,
}: SimulationControlsProps) {
  return (
    <section className="rounded-3xl border border-black/10 bg-[#17211b] p-6 text-white sm:p-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/45">
            Simulation engine
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Adjust energy conditions
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">
            Modify renewable generation, electricity demand and
            storage capacity to observe how the energy system responds.
          </p>
        </div>

        <div className="rounded-full bg-white/10 px-4 py-2 text-xs text-white/60">
          Live simulation
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">

        {/* SOLAR */}
        <div className="rounded-2xl bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Sun size={18} />
              </div>

              <div>
                <p className="text-sm font-medium">
                  Solar intensity
                </p>

                <p className="text-xs text-white/40">
                  Renewable generation
                </p>
              </div>
            </div>

            <span className="text-sm font-semibold">
              {solarFactor}%
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="150"
            value={solarFactor}
            onChange={(event) =>
              onSolarChange(Number(event.target.value))
            }
            className="mt-5 w-full accent-white"
          />

          <div className="mt-2 flex justify-between text-[10px] text-white/35">
            <span>0%</span>
            <span>75%</span>
            <span>150%</span>
          </div>
        </div>

        {/* WIND */}
        <div className="rounded-2xl bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Wind size={18} />
              </div>

              <div>
                <p className="text-sm font-medium">
                  Wind availability
                </p>

                <p className="text-xs text-white/40">
                  Wind generation
                </p>
              </div>
            </div>

            <span className="text-sm font-semibold">
              {windFactor}%
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="150"
            value={windFactor}
            onChange={(event) =>
              onWindChange(Number(event.target.value))
            }
            className="mt-5 w-full accent-white"
          />

          <div className="mt-2 flex justify-between text-[10px] text-white/35">
            <span>0%</span>
            <span>75%</span>
            <span>150%</span>
          </div>
        </div>

        {/* DEMAND */}
        <div className="rounded-2xl bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Gauge size={18} />
              </div>

              <div>
                <p className="text-sm font-medium">
                  Demand level
                </p>

                <p className="text-xs text-white/40">
                  Electricity consumption
                </p>
              </div>
            </div>

            <span className="text-sm font-semibold">
              {demandFactor}%
            </span>
          </div>

          <input
            type="range"
            min="50"
            max="150"
            value={demandFactor}
            onChange={(event) =>
              onDemandChange(Number(event.target.value))
            }
            className="mt-5 w-full accent-white"
          />

          <div className="mt-2 flex justify-between text-[10px] text-white/35">
            <span>50%</span>
            <span>100%</span>
            <span>150%</span>
          </div>
        </div>

        {/* BATTERY */}
        <div className="rounded-2xl bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Battery size={18} />
              </div>

              <div>
                <p className="text-sm font-medium">
                  Battery capacity
                </p>

                <p className="text-xs text-white/40">
                  Available storage
                </p>
              </div>
            </div>

            <span className="text-sm font-semibold">
              {batteryCapacity} kWh
            </span>
          </div>

          <input
            type="range"
            min="500"
            max="2000"
            step="100"
            value={batteryCapacity}
            onChange={(event) =>
              onBatteryChange(Number(event.target.value))
            }
            className="mt-5 w-full accent-white"
          />

          <div className="mt-2 flex justify-between text-[10px] text-white/35">
            <span>500</span>
            <span>1,250</span>
            <span>2,000 kWh</span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default SimulationControls