import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

function Navbar() {
  return (
    <header className="border-b border-black/10 bg-[#f7f8f5]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#17211b]">
            <span className="text-sm font-semibold text-white">
              D
            </span>
          </div>

          <div>
            <p className="text-[15px] font-semibold tracking-tight">
              DecentraGrid
            </p>

            <p className="text-[10px] uppercase tracking-[0.16em] text-gray-500">
              Energy Intelligence
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          <a
            href="#platform"
            className="text-gray-600 transition hover:text-[#17211b]"
          >
            Platform
          </a>

          <a
            href="#models"
            className="text-gray-600 transition hover:text-[#17211b]"
          >
            Models
          </a>

          <a
            href="#scenarios"
            className="text-gray-600 transition hover:text-[#17211b]"
          >
            Scenarios
          </a>

          <a
            href="#about"
            className="text-gray-600 transition hover:text-[#17211b]"
          >
            About
          </a>
        </nav>

        <Link
          to="/designer"
          className="group flex items-center gap-2 rounded-full bg-[#17211b] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#26352c]"
        >
          Launch Designer

          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

      </div>
    </header>
  )
}

export default Navbar