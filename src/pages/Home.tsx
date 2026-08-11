import { ArrowRight, BarChart3, GitBranch, SlidersHorizontal } from "lucide-react"
import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"
import EnergyFlow from "../components/EnergyFlow"
import CapabilityCard from "../components/CapabilityCard"

function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8f5] text-[#17211b]">

      <Navbar />

      <main>

        {/* Hero */}
        <section
          id="platform"
          className="mx-auto max-w-7xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24"
        >
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

            {/* Hero text */}
            <div>

              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#17211b]" />

                <span className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
                  Energy Systems Research
                </span>
              </div>

              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                Designing resilient energy systems for a changing world.
              </h1>

              <p className="mt-7 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
                Explore how renewable generation, energy storage and
                electricity demand interact through interactive
                mathematical modelling and simulation.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">

                <Link
                  to="/designer"
                  className="group flex items-center gap-2 rounded-full bg-[#17211b] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#26352c]"
                >
                  Design an energy system

                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="#models"
                  className="rounded-full border border-black/15 px-6 py-3.5 text-sm font-medium transition hover:bg-white"
                >
                  Explore the models
                </a>

              </div>

              {/* Small metrics */}
              <div className="mt-12 grid max-w-lg grid-cols-3 border-y border-black/10">

                <div className="py-5">
                  <p className="text-2xl font-semibold tracking-tight">
                    24h
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Simulation horizon
                  </p>
                </div>

                <div className="border-l border-black/10 py-5 pl-5">
                  <p className="text-2xl font-semibold tracking-tight">
                    4+
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    System components
                  </p>
                </div>

                <div className="border-l border-black/10 py-5 pl-5">
                  <p className="text-2xl font-semibold tracking-tight">
                    3
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Core model layers
                  </p>
                </div>

              </div>

            </div>

            {/* Energy system */}
            <EnergyFlow />

          </div>
        </section>

        {/* Capabilities */}
        <section
          id="models"
          className="border-y border-black/10 bg-white"
        >
          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">

            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
                  Core capabilities
                </p>

                <h2 className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  From system configuration to performance analysis.
                </h2>
              </div>

              <div className="grid gap-10 sm:grid-cols-3">

                <CapabilityCard
                  number="01"
                  title="Renewable integration"
                  description="Explore how variable solar and wind resources interact with changing electricity demand."
                />

                <CapabilityCard
                  number="02"
                  title="Energy storage"
                  description="Study how battery storage can shift energy across periods of generation and demand."
                />

                <CapabilityCard
                  number="03"
                  title="System optimization"
                  description="Evaluate alternative configurations and investigate trade-offs between performance and sustainability."
                />

              </div>

            </div>

          </div>
        </section>

        {/* How it works */}
        <section
          id="scenarios"
          className="mx-auto max-w-7xl px-6 py-20 sm:py-28"
        >

          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
              How it works
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Configure. Simulate. Analyze.
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600">
              DecentraGrid provides a simplified environment for
              investigating the behaviour of decentralised energy systems.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">

            <div className="relative border-t border-black/10 pt-6">
              <SlidersHorizontal size={22} strokeWidth={1.6} />

              <p className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-gray-400">
                01
              </p>

              <h3 className="mt-2 text-xl font-semibold">
                Configure
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Define community demand, renewable capacity and
                energy-storage characteristics.
              </p>
            </div>

            <div className="relative border-t border-black/10 pt-6">
              <GitBranch size={22} strokeWidth={1.6} />

              <p className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-gray-400">
                02
              </p>

              <h3 className="mt-2 text-xl font-semibold">
                Simulate
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Model the interaction between renewable generation,
                demand, storage and grid supply over time.
              </p>
            </div>

            <div className="relative border-t border-black/10 pt-6">
              <BarChart3 size={22} strokeWidth={1.6} />

              <p className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-gray-400">
                03
              </p>

              <h3 className="mt-2 text-xl font-semibold">
                Analyze
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Evaluate renewable penetration, storage utilisation,
                grid dependence and other system indicators.
              </p>
            </div>

          </div>

        </section>

        {/* About */}
        <section
          id="about"
          className="border-t border-black/10 bg-[#17211b] text-white"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
                About DecentraGrid
              </p>

              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
                A digital environment for exploring energy-system behaviour.
              </h2>
            </div>

            <div>
              <p className="max-w-2xl text-base leading-8 text-white/65">
                DecentraGrid explores the interaction between renewable
                generation, electricity demand and energy storage through
                simplified mathematical models and interactive simulation.
                The platform is designed as an evolving environment for
                understanding system behaviour and evaluating alternative
                configurations.
              </p>

              <Link
                to="/designer"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#17211b]"
              >
                Open Energy Designer

                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

          </div>
        </section>

      </main>

    </div>
  )
}

export default Home