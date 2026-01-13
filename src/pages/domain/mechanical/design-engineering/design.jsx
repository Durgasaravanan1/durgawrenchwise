import React, { useState } from "react";
import { CheckCircle, Users, Award, Zap } from "lucide-react";
import Form from "../Form/Form";

const highlights = [
  {
    icon: Zap,
    title: "Industry-Standard Tools",
    description:
      "Master CATIA, Fusion 360, and AutoCAD—the tools used in Fortune 500 engineering firms.",
  },
  {
    icon: Users,
    title: "Expert CAD Mentorship",
    description:
      "Learn from professional designers who've shipped products across automotive, aerospace, and consumer tech.",
  },
  {
    icon: Award,
    title: "Portfolio-Ready Projects",
    description:
      "Build a comprehensive design portfolio showcasing product design, assembly, and manufacturing drawings.",
  },
];

export default function DesignEngineeringPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-block bg-emerald-100 text-emerald-800 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Design Engineering
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              From Concept to Manufacturing
            </h1>

            <p className="text-xl text-gray-600 mb-8">
              Master advanced CAD design, product engineering, and
              design-to-manufacturing workflows used in modern product development.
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

      {/* Highlights */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 text-center border hover:shadow-lg transition-shadow"
                >
                  <Icon className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>

          {/* Program Card */}
          <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  What You'll Learn
                </h3>
                <ul className="space-y-3 text-gray-700">
                  {[
                    "3D Parametric Modeling & Assembly Design",
                    "Manufacturing Drawings & GD&T Principles",
                    "Design for Manufacturing (DFM) Best Practices",
                    "Real-World Product Design Projects",
                  ].map((text, i) => (
                    <li key={i} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-lg text-center">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  4-Week Intensive Program
                </h4>
                <p className="text-gray-600 mb-4">
                  Learn industry-standard design workflows through hands-on
                  projects and real manufacturing constraints.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white w-full py-3 rounded-lg font-medium"
                >
                  Enroll Now
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ✅ SAME reusable form logic */}
      <Form isOpen={showForm} onClose={() => setShowForm(false)} />

    </div>
  );
}
