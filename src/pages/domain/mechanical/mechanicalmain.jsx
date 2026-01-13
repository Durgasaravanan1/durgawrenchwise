import React from "react"
import {
  Cog,
  Ruler,
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  Waves,
  Brain,
  Wrench,
  Zap,
} from "lucide-react"

const specializations = [
  {
    icon: Ruler,
    title: "Design Engineering",
    description:
      "Master CAD, product design, and design-to-manufacturing workflow.",
    features: ["Advanced CAD", "Design Thinking", "Portfolio Projects", "Industry Tools"],
    href: "/mechanical/design",
    available: true,
    color: "emerald",
  },
  {
    icon: Cog,
    title: "Manufacturing & Quality",
    description:
      "Process optimization, quality systems, lean manufacturing, and Industry 4.0.",
    features: ["Process Design", "Quality Systems", "Lean Principles", "Industry 4.0"],
    href: "/mechanical/manufacturing",
    available: true,
    color: "emerald",
  },
  {
    icon: Waves,
    title: "Simulation & Analysis (CFD)",
    description:
      "Hands-on CFD, FEA, and thermal analysis using industry tools.",
    features: ["OpenFOAM", "FEA", "CFD Modeling", "Thermal Analysis"],
    href: "/mechanical/simulation",
    available: true,
    color: "emerald",
  },
]

const highlights = [
  {
    icon: Brain,
    title: "Rigorous Engineering Curriculum",
    description:
      "Academic rigor combined with real-world engineering challenges.",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Learn from engineers with real industry experience.",
  },
  {
    icon: Award,
    title: "Hands-On Project Portfolio",
    description:
      "Build real engineering projects across domains.",
  },
]

const cfdTools = [
  {
    title: "Turbulence Calculator",
    description: "Compute turbulence parameters from velocity and intensity",
    icon: Zap,
    href: "/cfd-tools/turbulence-calculator",
  },
  {
    title: "y+ Calculator",
    description: "Calculate wall-plus distance for mesh sizing",
    icon: Zap,
    href: "/cfd-tools/y-plus-calculator",
  },
  {
    title: "Mesh Refinement Level",
    description: "Generate mesh refinement ratios for convergence",
    icon: Zap,
    href: "/cfd-tools/mesh-refinement",
  },
  {
    title: "Boundary Condition Toolbox",
    description: "Quick reference for CFD boundary conditions",
    icon: Zap,
    href: "/cfd-tools/toolbox",
  },
  {
    title: "Mesh Layer Calculator",
    description: "Compute boundary layer mesh parameters",
    icon: Zap,
    href: "/cfd-tools/mesh-layer-calculator",
  },
  {
    title: "Convection-Diffusion Solver",
    description: "Analyze Peclet number and schemes",
    icon: Zap,
    href: "/cfd-tools/convection-diffusion-solver",
  },
]

export default function MechanicalEngineeringPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 via-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block bg-emerald-100 text-emerald-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
            Mechanical Engineering
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Engineering Solutions That Shape the World
          </h1>

          <p className="text-xl text-gray-600 mb-6">
            Learn CAD, CFD, manufacturing, and simulation with industry-grade rigor.
          </p>

          <p className="text-lg text-gray-500 mb-8">
            From fundamentals to advanced tools, build job-ready mechanical skills.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#specializations"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-md font-semibold"
            >
              Explore Programs
            </a>
            <a
              href="#schedule"
              className="border border-gray-300 px-6 py-3 rounded-md font-semibold text-gray-700 hover:bg-gray-100"
            >
              View Free Webinars
            </a>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="border rounded-xl p-6 text-center hover:shadow-lg transition"
            >
              <h.icon className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">{h.title}</h3>
              <p className="text-gray-600">{h.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specializations */}
      <section id="specializations" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Choose Your Specialization
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {specializations.map((spec, i) => (
              <div
                key={i}
                className="border rounded-xl p-6 flex flex-col hover:shadow-lg transition"
              >
                <spec.icon
                  className={`h-12 w-12 mb-4 ${
                    spec.color === "emerald" ? "text-emerald-600" : "text-blue-600"
                  }`}
                />
                <h3 className="text-xl font-semibold mb-2">{spec.title}</h3>
                <p className="text-gray-600 mb-4">{spec.description}</p>

                <ul className="space-y-2 mb-6">
                  {spec.features.map((f, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-emerald-600 mr-2" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={spec.href}
                  className={`mt-auto text-center px-4 py-2 rounded-md font-semibold text-white ${
                    spec.color === "emerald"
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  Explore <ArrowRight className="inline h-4 w-4 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CFD Tools */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Interactive CFD Tools
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cfdTools.map((tool, i) => (
              <a
                key={i}
                href={tool.href}
                className="border rounded-xl p-6 hover:shadow-lg transition group"
              >
                <tool.icon className="h-10 w-10 text-emerald-600 mb-3 group-hover:scale-110 transition" />
                <h3 className="font-semibold mb-2 group-hover:text-emerald-600">
                  {tool.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">{tool.description}</p>
                <span className="text-emerald-600 font-semibold text-sm">
                  Open Tool <ArrowRight className="inline h-4 w-4 ml-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section id="schedule" className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {[
            { title: "Weekly Free Webinars", icon: Waves, color: "emerald" },
            { title: "Monthly Bootcamps", icon: Wrench, color: "blue" },
            { title: "Tools & Resources", icon: Brain, color: "emerald" },
          ].map((item, i) => (
            <div key={i} className="border rounded-xl p-6 text-center">
              <item.icon
                className={`h-10 w-10 mx-auto mb-4 ${
                  item.color === "emerald" ? "text-emerald-600" : "text-blue-600"
                }`}
              />
              <h3 className="font-semibold text-lg">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
