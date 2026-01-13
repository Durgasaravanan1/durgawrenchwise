// import React from "react";
// import { CheckCircle, Users, Gauge, TrendingUp } from "lucide-react";

// const highlights = [
//   {
//     icon: Gauge,
//     title: "Quality Systems & Standards",
//     description: "Master ISO 9001, Six Sigma, and statistical process control—the backbone of modern manufacturing.",
//   },
//   {
//     icon: Users,
//     title: "Industry 4.0 Expertise",
//     description:
//       "Learn automation, IoT integration, and digital manufacturing from engineers driving Industry 4.0 adoption.",
//   },
//   {
//     icon: TrendingUp,
//     title: "Lean Manufacturing",
//     description:
//       "Implement efficiency improvements and waste elimination through proven lean principles and methodologies.",
//   },
// ];

// export default function ManufacturingQualityPage() {
//   return (
//     <div className="min-h-screen bg-white">
//       {/* Header - You'll need to replace this with your actual Header component */}
//       {/* <header className="bg-white shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//           <div className="flex justify-between items-center">
//             <div className="text-2xl font-bold text-gray-900">Manufacturing Academy</div>
//             <nav className="hidden md:flex space-x-8">
//               <a href="#" className="text-gray-700 hover:text-emerald-600">Home</a>
//               <a href="#" className="text-gray-700 hover:text-emerald-600">Courses</a>
//               <a href="#" className="text-gray-700 hover:text-emerald-600">About</a>
//               <a href="#" className="text-gray-700 hover:text-emerald-600">Contact</a>
//             </nav>
//             <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700">
//               Get Started
//             </button>
//           </div>
//         </div>
//       </header> */}

//       {/* Hero Section */}
//       <section className="py-20 bg-gradient-to-br from-emerald-50 to-cyan-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center max-w-4xl mx-auto">
//             <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
//               Manufacturing & Quality
//             </span>
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
//               Excellence in Manufacturing
//             </h1>
//             <p className="text-xl text-gray-600 mb-8">
//               Master process optimization, quality systems, and lean manufacturing. Learn how to drive efficiency,
//               reduce costs, and implement Industry 4.0 in modern manufacturing environments.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-medium">
//                 Get Started
//               </button>
//               <button className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3 rounded-lg font-medium">
//                 View Curriculum
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Why Manufacturing & Quality */}
//       <section className="py-20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Manufacturing Expertise Matters</h2>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8 mb-16">
//             {highlights.map((highlight, index) => {
//               const Icon = highlight.icon;
//               return (
//                 <div
//                   key={index}
//                   className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow border border-gray-100"
//                 >
//                   <div className="flex justify-center mb-4">
//                     <Icon className="h-12 w-12 text-emerald-600" />
//                   </div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-3">{highlight.title}</h3>
//                   <p className="text-gray-600">{highlight.description}</p>
//                 </div>
//               );
//             })}
//           </div>

//           <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-2xl p-8">
//             <div className="grid md:grid-cols-2 gap-8 items-center">
//               <div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
//                 <ul className="space-y-3 text-gray-700">
//                   <li className="flex items-center">
//                     <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
//                     Process Design & Optimization Techniques
//                   </li>
//                   <li className="flex items-center">
//                     <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
//                     Six Sigma & Statistical Process Control
//                   </li>
//                   <li className="flex items-center">
//                     <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
//                     Lean Manufacturing & Value Stream Mapping
//                   </li>
//                   <li className="flex items-center">
//                     <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
//                     Digital Manufacturing & Industry 4.0
//                   </li>
//                 </ul>
//               </div>
//               <div className="text-center">
//                 <div className="bg-white rounded-lg p-6 shadow-lg">
//                   <h4 className="text-lg font-semibold text-gray-900 mb-2">4-Week Intensive Program</h4>
//                   <p className="text-gray-600 mb-4">
//                     Master modern manufacturing practices through case studies and real-world operational challenges.
//                   </p>
//                   <button className="bg-emerald-600 hover:bg-emerald-700 text-white w-full py-3 rounded-lg font-medium">
//                     Enroll Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer - You'll need to replace this with your actual Footer component */}
//       {/* <footer className="bg-gray-900 text-white py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center">
//             <p>© 2024 Manufacturing Academy. All rights reserved.</p>
//           </div>
//         </div>
//       </footer> */}
//     </div>
//   );
// }


import React, { useState } from "react";
import { CheckCircle, Users, Gauge, TrendingUp } from "lucide-react";
import Form from "../Form/Form";

const highlights = [
  {
    icon: Gauge,
    title: "Quality Systems & Standards",
    description:
      "Master ISO 9001, Six Sigma, and statistical process control—the backbone of modern manufacturing.",
  },
  {
    icon: Users,
    title: "Industry 4.0 Expertise",
    description:
      "Learn automation, IoT integration, and digital manufacturing from engineers driving Industry 4.0 adoption.",
  },
  {
    icon: TrendingUp,
    title: "Lean Manufacturing",
    description:
      "Implement efficiency improvements and waste elimination through proven lean principles and methodologies.",
  },
];

export default function ManufacturingQualityPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
            Manufacturing & Quality
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Excellence in Manufacturing
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Master process optimization, quality systems, and lean manufacturing.
          </p>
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
                  className="bg-white rounded-xl shadow-md p-6 text-center border"
                >
                  <Icon className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>

          {/* Program Card */}
          <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">What You'll Learn</h3>
                <ul className="space-y-3">
                  {[
                    "Process Design & Optimization",
                    "Six Sigma & SPC",
                    "Lean Manufacturing",
                    "Industry 4.0 & Digital Manufacturing",
                  ].map((text, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h4 className="text-lg font-semibold mb-2">
                  4-Week Intensive Program
                </h4>
                <p className="text-gray-600 mb-4">
                  Learn through real-world manufacturing challenges.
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

      {/* ✅ Reusable Form Component */}
      <Form isOpen={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
}
