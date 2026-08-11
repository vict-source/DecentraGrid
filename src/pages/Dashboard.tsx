import { useState } from "react"
import {
  ArrowLeft,
  Activity,
  Battery,
  Cloud,
  Home,
  Leaf,
  Sun,
  Wind,
  Zap,
  AlertTriangle,
} from "lucide-react"
import { Link } from "react-router-dom"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import Navbar from "../components/Navbar"
import SimulationControls from "../components/simulation/SimulationControls"
import { simulateEnergySystem } from "../models/energyModel"

function Dashboard() {
  const [solarFactor, setSolarFactor] = useState(100)
  const [windFactor, setWindFactor] = useState(100)
  const [demandFactor, setDemandFactor] = useState(100)
  const [batteryCapacity, setBatteryCapacity] = useState(1000)

  const simulation = simulateEnergySystem({
    solarCapacity: 500 * (solarFactor / 100),
    windCapacity: 200 * (windFactor / 100),
    batteryCapacity,
    dailyDemand: 4500 * (demandFactor / 100),
  })

  const renewableShare =
    simulation.totalDemand > 0
      ? Math.min(
          100,
          (simulation.renewableGeneration /
            simulation.totalDemand) *
            100,
        )
      : 0

  const supplyReliability =
    simulation.totalDemand > 0
      ? Math.max(
          0,
          Math.min(
            100,
            ((simulation.totalDemand -
              simulation.unmetDemand) /
              simulation.totalDemand) *
              100,
          ),
        )
      : 0

  const estimatedCO2Reduction =
    simulation.estimatedCO2Reduction

  const status =
    supplyReliability >= 99
      ? "Stable"
      : supplyReliability >= 90
        ? "Moderate"
        : "Attention required"

  return (
    <div className="min-h-screen bg-[#f7f8f5] text-[#17211b]">

      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">

        {/* HEADER */}
        <div className="mb-10">

          <Link
            to="/"
            className="mb-7 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#17211b]"
          >
            <ArrowLeft size={15} />
            Back to platform
          </Link>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <div className="max-w-3xl">

              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-400">
                Energy Intelligence Dashboard
              </p>

              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Understand your energy system.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">
                Monitor renewable generation, electricity demand,
                battery behaviour and grid dependence across the
                simulated decentralised energy system.
              </p>

            </div>

            <Link
              to="/designer"
              className="inline-flex items-center justify-center rounded-full bg-[#17211b] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#26352c]"
            >
              Open system designer
            </Link>

          </div>

        </div>

        {/* SIMULATION CONTROLS */}
        <div className="mb-6">

          <SimulationControls
            solarFactor={solarFactor}
            windFactor={windFactor}
            demandFactor={demandFactor}
            batteryCapacity={batteryCapacity}
            onSolarChange={setSolarFactor}
            onWindChange={setWindFactor}
            onDemandChange={setDemandFactor}
            onBatteryChange={setBatteryCapacity}
          />

        </div>

        {/* SYSTEM STATUS */}
        <div className="mb-6 flex flex-col justify-between gap-4 rounded-3xl border border-black/10 bg-white p-5 sm:flex-row sm:items-center sm:px-6">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef2ed]">

              {supplyReliability >= 99 ? (
                <Activity size={18} />
              ) : (
                <AlertTriangle size={18} />
              )}

            </div>

            <div>

              <p className="text-sm font-medium">
                System status · {status}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Based on the current 24-hour simulation
              </p>

            </div>

          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">

            <span className="h-2 w-2 rounded-full bg-green-600" />

            Simulation active

          </div>

        </div>

        {/* KPI CARDS */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* RENEWABLE */}
          <div className="rounded-3xl border border-black/10 bg-white p-6">

            <div className="flex items-center justify-between">

              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Renewable share
              </p>

              <Leaf size={18} />

            </div>

            <p className="mt-5 text-4xl font-semibold">

              {renewableShare.toFixed(1)}

              <span className="text-xl">
                %
              </span>

            </p>

            <p className="mt-2 text-xs text-gray-400">
              Renewable generation relative to demand
            </p>

          </div>

          {/* GRID */}
          <div className="rounded-3xl border border-black/10 bg-white p-6">

            <div className="flex items-center justify-between">

              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Grid energy
              </p>

              <Zap size={18} />

            </div>

            <p className="mt-5 text-4xl font-semibold">

              {simulation.gridEnergy.toFixed(0)}

              <span className="ml-1 text-xl font-normal text-gray-400">
                kWh
              </span>

            </p>

            <p className="mt-2 text-xs text-gray-400">
              Estimated grid requirement
            </p>

          </div>

          {/* RELIABILITY */}
          <div className="rounded-3xl border border-black/10 bg-white p-6">

            <div className="flex items-center justify-between">

              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Reliability
              </p>

              <Activity size={18} />

            </div>

            <p className="mt-5 text-4xl font-semibold">

              {supplyReliability.toFixed(1)}

              <span className="text-xl">
                %
              </span>

            </p>

            <p className="mt-2 text-xs text-gray-400">
              Demand successfully supplied
            </p>

          </div>

          {/* CO2 */}
          <div className="rounded-3xl border border-black/10 bg-white p-6">

            <div className="flex items-center justify-between">

              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                CO₂ reduction
              </p>

              <Cloud size={18} />

            </div>

            <p className="mt-5 text-4xl font-semibold">

              {estimatedCO2Reduction.toFixed(0)}

              <span className="ml-1 text-xl font-normal text-gray-400">
                kg
              </span>

            </p>

            <p className="mt-2 text-xs text-gray-400">
              Estimated avoided emissions
            </p>

          </div>

        </div>

        {/* OVERVIEW */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">

          {/* DEMAND */}
          <div className="rounded-3xl border border-black/10 bg-white p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0f2ed]">
                <Home size={19} />
              </div>

              <div>

                <p className="text-sm font-medium">
                  Community demand
                </p>

                <p className="text-xs text-gray-400">
                  Daily electricity consumption
                </p>

              </div>

            </div>

            <p className="mt-7 text-3xl font-semibold">

              {simulation.totalDemand.toFixed(0)}

              <span className="ml-1 text-sm font-normal text-gray-400">
                kWh/day
              </span>

            </p>

          </div>

          {/* SOLAR */}
          <div className="rounded-3xl border border-black/10 bg-white p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0f2ed]">
                <Sun size={19} />
              </div>

              <div>

                <p className="text-sm font-medium">
                  Solar generation
                </p>

                <p className="text-xs text-gray-400">
                  Daily simulated output
                </p>

              </div>

            </div>

            <p className="mt-7 text-3xl font-semibold">

              {simulation.solarGeneration.toFixed(0)}

              <span className="ml-1 text-sm font-normal text-gray-400">
                kWh
              </span>

            </p>

          </div>

          {/* WIND */}
          <div className="rounded-3xl border border-black/10 bg-white p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0f2ed]">
                <Wind size={19} />
              </div>

              <div>

                <p className="text-sm font-medium">
                  Wind generation
                </p>

                <p className="text-xs text-gray-400">
                  Daily simulated output
                </p>

              </div>

            </div>

            <p className="mt-7 text-3xl font-semibold">

              {simulation.windGeneration.toFixed(0)}

              <span className="ml-1 text-sm font-normal text-gray-400">
                kWh
              </span>

            </p>

          </div>

        </div>

        {/* ENERGY FLOW */}
        <div className="mt-6 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

            <div>

              <p className="text-sm font-medium">
                Energy flow
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Solar, wind and community demand over the
                simulated 24-hour period.
              </p>

            </div>

            <span className="rounded-full border border-black/10 px-3 py-1.5 text-xs text-gray-400">
              24-hour horizon
            </span>

          </div>

          <div className="mt-8 h-[380px] w-full">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <AreaChart
                data={simulation.hourlyData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 10,
                }}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5e7e3"
                />

                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={50}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="solar"
                  name="Solar"
                  stroke="#d97706"
                  fill="#f7dfbd"
                />

                <Area
                  type="monotone"
                  dataKey="wind"
                  name="Wind"
                  stroke="#64748b"
                  fill="#dce2e8"
                />

                <Area
                  type="monotone"
                  dataKey="demand"
                  name="Demand"
                  stroke="#17211b"
                  fill="#dfe5df"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* LOWER GRID */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">

          {/* BATTERY */}
          <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm font-medium">
                  Battery intelligence
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Storage behaviour during the simulation
                </p>

              </div>

              <Battery size={20} />

            </div>

            <div className="mt-8">

              <div className="flex items-end justify-between">

                <div>

                  <p className="text-4xl font-semibold">
                    {simulation.batteryUtilisation.toFixed(1)}%
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Battery utilisation
                  </p>

                </div>

                <p className="text-sm text-gray-500">
                  {simulation.batteryCapacity.toLocaleString()} kWh
                </p>

              </div>

              <div className="mt-5 h-3 rounded-full bg-gray-100">

                <div
                  className="h-3 rounded-full bg-[#17211b]"
                  style={{
                    width: `${Math.min(
                      100,
                      simulation.batteryUtilisation,
                    )}%`,
                  }}
                />

              </div>

            </div>

            <div className="mt-8 h-[240px] w-full">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <AreaChart data={simulation.hourlyData}>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7e3"
                  />

                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    tick={{ fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    width={45}
                  />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="battery"
                    name="Battery"
                    stroke="#17211b"
                    fill="#dfe5df"
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* INSIGHTS */}
          <div className="rounded-3xl bg-[#17211b] p-6 text-white sm:p-8">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <Leaf size={19} />
              </div>

              <div>

                <p className="text-sm font-medium">
                  Energy intelligence
                </p>

                <p className="text-xs text-white/45">
                  Automated system observations
                </p>

              </div>

            </div>

            <div className="mt-8 space-y-6">

              <div>

                <p className="text-xs uppercase tracking-wide text-white/40">
                  Renewable contribution
                </p>

                <p className="mt-2 text-sm leading-6 text-white/75">
                  Renewable resources currently provide{" "}
                  <span className="font-semibold text-white">
                    {renewableShare.toFixed(1)}%
                  </span>{" "}
                  of simulated daily demand.
                </p>

              </div>

              <div className="border-t border-white/10 pt-6">

                <p className="text-xs uppercase tracking-wide text-white/40">
                  Grid exposure
                </p>

                <p className="mt-2 text-sm leading-6 text-white/75">
                  The system requires approximately{" "}
                  <span className="font-semibold text-white">
                    {simulation.gridEnergy.toFixed(0)} kWh
                  </span>{" "}
                  of grid energy during the simulated day.
                </p>

              </div>

              <div className="border-t border-white/10 pt-6">

                <p className="text-xs uppercase tracking-wide text-white/40">
                  Sustainability
                </p>

                <p className="mt-2 text-sm leading-6 text-white/75">
                  Estimated renewable generation avoids approximately{" "}
                  <span className="font-semibold text-white">
                    {estimatedCO2Reduction.toFixed(0)} kg
                  </span>{" "}
                  of CO₂ emissions.
                </p>

              </div>

            </div>

            <div className="mt-8 border-t border-white/10 pt-6">

              <p className="text-xs leading-5 text-white/40">
                Dashboard results are scenario-level estimates based
                on the simplified DecentraGrid energy model and
                should not be interpreted as detailed engineering
                design outputs.
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  )
}

export default Dashboard