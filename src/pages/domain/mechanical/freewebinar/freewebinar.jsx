import { useState, useEffect } from "react";
import { CheckCircle2, Zap, X, Download } from "lucide-react";
import Logo from "../../../../assets/Siddharthabg.png";
import WebinarPDF from '../../../../assets/webinar.pdf'
import { toast, ToastContainer } from "react-toastify";
import { saveAs } from "file-saver";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
export default function FreeWebinarPage() {
    const [isRegistering, setIsRegistering] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [timeLeft, setTimeLeft] = useState({ days: 5, hours: 12, minutes: 30 });
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        organization: "",
    });

    const targetDate = new Date("2026-01-16T23:59:59").getTime();

    useEffect(() => {
        const updateCountdown = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference > 0) {
                const days = Math.floor(difference / (1000 * 60 * 60 * 24));
                const hours = Math.floor(
                    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
                );
                const minutes = Math.floor(
                    (difference % (1000 * 60 * 60)) / (1000 * 60)
                );
                const seconds = Math.floor((difference % (1000 * 60)) / 1000);

                setTimeLeft({ days, hours, minutes, seconds });
            } else {
                // Countdown expired
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        // Initial calculation
        updateCountdown();

        // Update every second
        const timer = setInterval(updateCountdown, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1 };
                if (prev.hours > 0)
                    return { ...prev, hours: prev.hours - 1, minutes: 59 };
                if (prev.days > 0)
                    return { ...prev, days: prev.days - 1, hours: 23, minutes: 59 };
                return prev;
            });
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    const Pdf = () => {
        try {
            saveAs(WebinarPDF, "webinar.pdf");
            toast.success("downloaded successfully!", {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
            });
        } catch (error) {
            toast.error("Failed to download PDF.", {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email) return;

        try {
            console.log("data send :", formData);

            const response = await axios.post(
                "http://localhost:5000/api/brevo/freewebinar-email",
                { payload: formData }
            );

            console.log("Email response:", response.data);

            setIsSubmitted(true);

            setTimeout(() => {
                setIsRegistering(false);
                setIsSubmitted(false);
                setFormData({ name: "", email: "", organization: "" });
            }, 3000);
        } catch (error) {
            console.error("Email send failed:", error);

            toast.error("Failed to send email. Try again later.", {
                position: "top-center",
                theme: "dark",
            });
        }
    };

    // Format number with leading zero
    const formatNumber = (num) => String(num).padStart(2, "0");
    return (
        <div className="min-h-screen bg-slate-950">
            {/* Hero Section */}
            <ToastContainer />
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 pt-20 pb-16">
                <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        {/* Left Content */}
                        <div className="flex-1 flex flex-col gap-6">
                            {/* FREE badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900/50 rounded-full border border-cyan-500/50 w-fit">
                                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                                <span className="text-sm font-bold text-cyan-300">
                                    Free Masterclass - Limited Seats
                                </span>
                            </div>

                            {/* Main Headline */}
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight">
                                Master Heat Transfer <span className="text-cyan-400">&</span>
                                <br />
                                <span className="text-cyan-400">Production CFD</span>
                            </h1>

                            {/* Subheadline */}
                            <p className="text-lg text-slate-200 max-w-xl font-medium">
                                60-minute intensive masterclass. Learn from industry experts.
                                Real case studies. No fees. Join 100 engineers transforming
                                thermal engineering.
                            </p>

                            {/* Urgency Badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-500/50 rounded-lg w-fit">
                                <Zap className="w-4 h-4 text-red-400" />
                                <span className="text-sm font-bold text-red-300">
                                    Only 23 spots remaining!
                                </span>
                            </div>

                            {/* Feature List */}
                            <div className="space-y-3">
                                {[
                                    "Live interactive session with proven engineers",
                                    "Real battery cooling case study walkthrough",
                                    "Q&A with CFD experts + exclusive resources",
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-slate-200 text-sm">{item}</span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <button
                                onClick={() => setIsRegistering(true)}
                                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-4 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 w-fit text-lg"
                            >
                                Reserve My Free Spot
                            </button>
                        </div>

                        {/* Right - Registration Info Card */}
                        <div className="flex-1 w-full">
                            <div className="bg-slate-800/60 backdrop-blur border border-cyan-500/30 p-8 rounded-2xl">
                                <div className="space-y-8">
                                    <div>
                                        <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4">
                                            Registration closes in
                                        </p>
                                        <div className="grid grid-cols-4 gap-3 ">
                                            {[
                                                { value: timeLeft.days, label: "Days" },
                                                { value: timeLeft.hours, label: "Hours" },
                                                { value: timeLeft.minutes, label: "Minutes" },
                                                { value: timeLeft.seconds, label: "Seconds" },
                                            ].map((item, idx) => (
                                                <div
                                                    key={idx}
                                                    className="bg-gradient-to-br edit-mob1  from-cyan-600 to-blue-600 rounded-lg p-4 text-center"
                                                >
                                                    <div className="text-4xl edit-mob lg:text-4xl sm:text-2xl font-black text-white">
                                                        {formatNumber(item.value)}
                                                    </div>
                                                    <div className="text-xs edit-mob2 lg:text-xs sm:text-[10px] font-semibold text-cyan-100 mt-2">
                                                        {item.label}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="border-t border-slate-700 pt-6 space-y-4">
                                        <div>
                                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                Date
                                            </p>
                                            <p className="text-xl font-black text-cyan-300">
                                                16th January, 2026
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                Time
                                            </p>
                                            <p className="text-xl font-black text-cyan-300">
                                                5:30 pm to 6:30 pm
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                Duration
                                            </p>
                                            <p className="text-white font-bold">60 Minutes Live</p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                Capacity
                                            </p>
                                            <p className="text-white font-bold">
                                                Limited to 100 Seats
                                            </p>
                                        </div>
                                          <div>
                                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                                                Format
                                            </p>
                                            <p className="text-white font-bold">
                                               Online Interactive
                                            </p>
                                        </div>

                                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900/50 rounded-full border border-cyan-500/50 w-fit">
                                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                                            <span className="text-sm font-bold text-cyan-300">
                                                Certificate will be provided after session completion
                                            </span>
                                        </div>
                                        <div>
                                            <button
                                                onClick={Pdf}
                                                className="bg-gradient-to-r from-cyan-500 flex gap-2 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-4 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50 w-fit text-lg"
                                            >
                                                <Download /> Click to get the exclusive PDF{" "}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why This Webinar Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-500 to-blue-500">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-black/60 border hover:scale-105 transition-all duration-300  border-cyan-500/50 p-8 sm:p-12 rounded-2xl">
                        <div className="flex  justify-center items-center  gap-4 mb-6 ">
                            <div className="w-14 h-14 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Zap className="w-7 h-7 text-cyan-400" />
                            </div>
                            <div>
                                <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
                                    Why This Webinar?
                                </h2>
                                <p className="text-cyan-300 font-semibold">
                                    The physics behind modern thermal systems
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4 text-slate-100">
                            <p className="text-lg leading-relaxed">
                                Heat is the silent killer of modern engineering systems. Whether
                                you're designing high-performance EV battery packs, cooling
                                sophisticated electronics, or optimizing HVAC systems—the
                                physics remain the same.
                            </p>
                            <p className="text-lg leading-relaxed">
                                In this free masterclass, we strip away complexity and visualize
                                the physics. Journey from fundamental thermodynamics to
                                cutting-edge CFD, culminating in a real-world battery cooling
                                case study on 16th January.
                            </p>
                        </div>

                        <div className="text-center">
                            <button
                                onClick={() => setIsRegistering(true)}
                                className="mt-8 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
                            >
                                Register Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* What You Will Learn Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950">
                <div className="max-w-4xl  mx-auto">
                    <h2 className="text-3xl learn-section sm:text-4xl font-black text-white mb-12 text-center">
                        What You Will Learn
                    </h2>
                    <div className="space-y-4">
                        {[
                            {
                                time: "0-15 min",
                                title: "Conduction: The Solid Pathway",
                                desc: "Move beyond Fourier's Law with TIMs and contact resistance",
                            },
                            {
                                time: "15-30 min",
                                title: "Convection: The Fluid Carrier",
                                desc: "Boundary layer physics and heat transfer coefficient dynamics",
                            },
                            {
                                time: "30-45 min",
                                title: "Radiation: The Invisible Force",
                                desc: "Nonlinearity, emissivity, and thermal runaway physics",
                            },
                            {
                                time: "45-55 min",
                                title: "The Role of CFD",
                                desc: "Conjugate heat transfer simulation and virtual thermocouples",
                            },
                            {
                                time: "55-60 min",
                                title: "EV Battery Cooling Case Study",
                                desc: "Real-world application of all concepts to battery pack design",
                            },
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-slate-800/50 border border-cyan-500/30 p-6 rounded-xl hover:border-cyan-400/60 hover:bg-slate-800/70 transition-all"
                            >
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                            {idx + 1}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-semibold text-cyan-400 uppercase tracking-wide mb-1">
                                            {item.time}
                                        </div>
                                        <h3 className="text-lg font-bold text-white mb-1">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-300 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <button
                            onClick={() => setIsRegistering(true)}
                            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
                        >
                            Join the Webinar
                        </button>
                    </div>
                </div>
            </section>

            {/* Who Should Attend Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8  bg-gradient-to-r from-cyan-500  to-blue-500">
                <div className="max-w-4xl mx-auto ">
                    <h2 className="text-3xl text-white sm:text-4xl font-black text-slate mb-8 text-center">
                        Who Should Attend?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: "🎓",
                                title: "Junior Engineers & Students",
                                desc: "Gain visual intuition for heat transfer that textbooks miss",
                            },
                            {
                                icon: "⚙️",
                                title: "Mechanical & Electrical Designers",
                                desc: "Understand thermal constraints driving your geometry",
                            },
                            {
                                icon: "🔬",
                                title: "CFD Enthusiasts",
                                desc: "Refine understanding of physics behind solver settings",
                            },
                        ].map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-black/60  border hover:scale-105  duration-300 border-cyan-500 p-6 rounded-xl text-center hover:border-cyan-400 transition-all"
                            >
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="text-lg font-bold text-white mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-slate-300 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-8 ">
                        <button
                            onClick={() => setIsRegistering(true)}
                            className="bg-slate-950 hover:bg-slate-900 text-white px-8 py-3 font-bold rounded-lg transform hover:scale-105 transition-all duration-300"
                        >
                            Register Today
                        </button>
                    </div>
                </div>
            </section>

            {/* Why Professionals Should Attend Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-950">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-black text-white mb-12 text-center">
                        Why Professionals Should Attend
                    </h2>

                    <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 backdrop-blur border border-cyan-500/50 p-8 rounded-xl">
                        <ul className="space-y-4 text-slate-100">
                            {[
                                {
                                    title: "Navigating y+:",
                                    desc: "Mesh requirements for resolving thermal boundary layers",
                                },
                                {
                                    title: "The Interface Trap:",
                                    desc: "Handle non-conformal mesh interfaces correctly",
                                },
                                {
                                    title: "Thermal Runaway Physics:",
                                    desc: "How radiation dominates failure propagation",
                                },
                                {
                                    title: "Simulation Economy:",
                                    desc: "Balance model fidelity with computational cost",
                                },
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <span className="w-2 h-2 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></span>
                                    <span>
                                        <strong className="text-cyan-300">{item.title}</strong>{" "}
                                        {item.desc}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="text-center mt-12">
                        <button
                            onClick={() => setIsRegistering(true)}
                            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-3 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/50"
                        >
                            Register Now
                        </button>
                    </div>
                </div>
            </section>

            {/* Mentor Section */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-200">
                <div className="max-w-3xl mx-auto ">
                    <h2 className="text-2xl font-black text-slate-950  mb-6 text-center">
                        Your Mentor
                    </h2>

                    <div className="bg-slate-950 border border-cyan-500/30 p-6 rounded-xl hover:scale-105 transition-all duration-300">
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <div className="flex-shrink-0">
                                <div className="w-20 overflow-hidden h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg">
                                    <img src={Logo} alt="siddhartha" />
                                </div>
                            </div>

                            <div className="flex-1">
                                <h3 className="text-xl font-black text-white">Siddhartha</h3>
                                <p className="text-sm font-bold text-cyan-400">
                                    BU Head – Mechanical Engineering
                                </p>

                                <p className="text-slate-300 text-xs leading-relaxed mt-2">
                                    MS in Aerospace Engineering, 4+ years hands-on CFD expertise.
                                    Specializes in combustion modeling, thermal systems, and
                                    OpenFOAM.
                                </p>

                                <div className="flex flex-wrap gap-2 mt-3">
                                    {["Combustion CFD", "Thermal Management"].map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="px-2 py-1 bg-cyan-500/20 text-cyan-300 font-semibold rounded text-xs border border-cyan-500/50"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-600 to-blue-600">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-black text-white mb-4">
                        Ready to Master the Thermal Domain?
                    </h2>
                    <p className="text-lg text-white/90 mb-8">
                        Join 500 engineers for this free 60-minute masterclass on 16th
                        January. Limited seats available.
                    </p>
                    <button
                        onClick={() => setIsRegistering(true)}
                        className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-4 font-bold rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg text-lg"
                    >
                        Claim Your Spot Now
                    </button>
                </div>
            </section>

            {/* Registration Modal */}
            {isRegistering && (
                <div
                    onClick={() => setIsRegistering(false)}
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-md bg-slate-900 border border-cyan-500/50 rounded-2xl shadow-2xl relative"
                    >
                        <button
                            onClick={() => setIsRegistering(false)}
                            className="absolute top-4 right-4 p-2 hover:bg-slate-800 rounded-lg transition-all"
                        >
                            <X className="w-5 h-5 text-slate-400" />
                        </button>

                        {isSubmitted ? (
                            <div className="p-8 text-center">
                                <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-cyan-500">
                                    <CheckCircle2 className="w-8 h-8 text-cyan-400" />
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2">
                                    You're All Set!
                                </h3>
                                <p className="text-slate-300 mb-2">
                                    You will receive webinar details through mail.
                                </p>
                                <p className="text-sm text-slate-400">
                                    Check your inbox and mark your calendar for 16th January!
                                </p>
                            </div>
                        ) : (
                            <div className="p-8">
                                <h3 className="text-2xl font-black text-white mb-2">
                                    Join the Masterclass
                                </h3>
                                <p className="text-slate-300 mb-6 text-sm">
                                    Complete the form to reserve your free spot
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-200 mb-2">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) =>
                                                setFormData({ ...formData, name: e.target.value })
                                            }
                                            className="w-full px-4 py-3 border border-cyan-500/30 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-200 mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) =>
                                                setFormData({ ...formData, email: e.target.value })
                                            }
                                            className="w-full px-4 py-3 border border-cyan-500/30 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-200 mb-2">
                                            Organization
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.organization}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    organization: e.target.value,
                                                })
                                            }
                                            className="w-full px-4 py-3 border border-cyan-500/30 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white"
                                            placeholder="Your company"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-3 rounded-lg transform hover:scale-105 transition-all duration-300 shadow-lg"
                                    >
                                        Register Now
                                    </button>
                                </form>

                                <p className="text-xs text-slate-400 text-center mt-4">
                                    We respect your privacy. Your email won't be shared.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
