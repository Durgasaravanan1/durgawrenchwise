import { CheckCircle, Users, Cpu, Gauge } from "lucide-react"
import { Link } from "react-router-dom"

const highlights = [
  {
    icon: Cpu,
    title: "OpenFOAM Mastery",
    description:
      "Master computational fluid dynamics simulation using OpenFOAM—the industry-standard open-source CFD solver.",
  },
  {
    icon: Gauge,
    title: "FEA & Structural Analysis",
    description:
      "Learn finite element analysis for stress, thermal, and dynamic simulations of complex engineering structures.",
  },
  {
    icon: Users,
    title: "Simulation-Led Engineering",
    description:
      "Get mentored by CFD and simulation experts who apply advanced analysis to real-world engineering problems.",
  },
]

export default function SimulationAnalysisPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
              Simulation & Analysis (CFD)
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
              Master OpenFOAM & Computational Fluid Dynamics
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Rigorous, hands-on training in computational fluid dynamics. Learn from fundamentals to advanced
              engineering using industry-standard OpenFOAM and FEA tools. Free webinars every week. Premium bootcamps
              built for practitioners.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-medium">
                Get Started
              </button>
              <button className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3 rounded-lg font-medium">
                View Curriculum
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why CFD & Simulation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why CFD & Simulation Engineering</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow border border-gray-100">
                  <div className="flex justify-center mb-4">
                    <Icon className="h-12 w-12 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{highlight.title}</h3>
                  <p className="text-gray-600">{highlight.description}</p>
                </div>
              )
            })}
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
                    CFD Fundamentals & Simulation Methodology
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
                    OpenFOAM Setup, Mesh Generation & Post-Processing
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
                    Advanced FEA & Thermal Analysis Techniques
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
                    Real-World Simulation Projects & Optimization
                  </li>
                </ul>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Comprehensive Program</h4>
                  <p className="text-gray-600 mb-4">
                    From basic CFD concepts to advanced engineering simulations with hands-on bootcamp projects.
                  </p>
                  
                  <Link to="/checkout" className="bg-emerald-600 hover:bg-emerald-700 text-white w-full py-3 px-5 rounded-lg font-medium">
                    Enroll Now - ₹2,999
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
  
    </div>
  )
}