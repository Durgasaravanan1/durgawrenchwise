// convert working 

import { useState } from "react";
import { X, ChevronLeft, Check, FileText, Calendar, Clock } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

export function FreebieModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [act, setAct] = useState(false);
  const [nextAvailableDate, setNextAvailableDate] = useState(null);
  const [isWithinLimit, setIsWithinLimit] = useState(false);

  const cseResources = [
    {
      id: 1,
      title: "API & Its Works",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/API & Its Works.pdf",
      pdfFileName: "API & Its Works.pdf",
    },
    {
      id: 2,
      title: "API Testing with Postman",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/API Testing with Postman.pdf",
      pdfFileName: "API Testing with Postman.pdf",
    },
    {
      id: 3,
      title: "API Rate Limiting",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/API Rate Limiting.pdf",
      pdfFileName: "API Rate Limiting.pdf",
    },
    {
      id: 4,
      title: "Beginners Backend Mistakes",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Beginners Backend Mistakes.pdf",
      pdfFileName: "Beginners Backend Mistakes.pdf",
    },
    {
      id: 5,
      title: "CORS",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/CORS (Cross-Origin Resource Sharing).pdf",
      pdfFileName: "CORS (Cross-Origin Resource Sharing).pdf",
    },
    {
      id: 6,
      title: "AWS vs Azure vs GCP ",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Cloud Computing Made Simple AWS vs Azure vs GCP Education-Friendly PPT.pdf",
      pdfFileName: "Cloud Computing Made Simple AWS vs Azure vs GCP Education-Friendly PPT.pdf",
    },
    {
      id: 7,
      title: "DOM",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/DOM How Browsers Interpret Your Code.pdf",
      pdfFileName: "DOM How Browsers Interpret Your Code.pdf",
    },
    {
      id: 8,
      title: "DevOps",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/DevOps  CICD and Why It Matters.pdf",
      pdfFileName: "DevOps  CICD and Why It Matters.pdf",
    },
    {
      id: 9,
      title: "Docker",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Docker for Developers Build Once, Run Anywhere.pdf",
      pdfFileName: "Docker for Developers Build Once, Run Anywhere.pdf",
    },
    {
      id: 10,
      title: "Error Handling in JavaScript & Node.js",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Error Handling in JavaScript & Node.js.pdf",
      pdfFileName: "Error Handling in JavaScript & Node.js.pdf",
    },
    {
      id: 11,
      title: "Frontend Framework",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/FRONTEND FRAMEWORK (1).pdf",
      pdfFileName: "FRONTEND FRAMEWORK (1).pdf",
    },
    {
      id: 12,
      title: "/Git & GitHub commands",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Git & GitHub commands.pdf",
      pdfFileName: "Git & GitHub commands.pdf",
    },
    {
      id: 13,
      title: "How AI & ML Are Changing Full Stack Development",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/How AI & ML Are Changing Full Stack Development.pdf",
      pdfFileName: "How AI & ML Are Changing Full Stack Development.pdf",
    },
    {
      id: 14,
      title: "Interview Questions",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Interview Questions.pdf",
      pdfFileName: "Interview Questions.pdf",
    },
    {
      id: 15,
      title: "JWT",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/JWT 15-12-2025 14_29_43_595.pdf",
      pdfFileName: "JWT 15-12-2025 14_29_43_595.pdf",
    },
    {
      id: 16,
      title: "MERN Stack",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/MERN STACK (1).pdf",
      pdfFileName: "MERN STACK (1).pdf",
    },
    {
      id: 17,
      title: "ML Pipeline",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Machine Learning Pipeline.pdf",
      pdfFileName: "Machine Learning Pipeline.pdf",
    },
    {
      id: 18,
      title: "Microservices Architecture",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Microservices Architecture.pdf",
      pdfFileName: "Microservices Architecture.pdf",
    },
    {
      id: 19,
      title: "Midware in Node.js",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Midware in Node.js.pdf",
      pdfFileName: "Midware in Node.js.pdf",
    },
    {
      id: 20,
      title: "MongoDB Schema Design",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/MongoDB Schema Design.pdf",
      pdfFileName: "MongoDB Schema Design.pdf",
    },
    {
      id: 21,
      title: "REST vs GraphQL",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/REST vs GraphQL Choosing the Right API Style.pdf",
      pdfFileName: "REST vs GraphQL Choosing the Right API Style.pdf",
    },
    {
      id: 22,
      title: "Full-Stack Development",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/ROADMAP FOR FULL STACK DEVELOPMENT.pdf",
      pdfFileName: "ROADMAP FOR FULL STACK DEVELOPMENT.pdf",
    },
    {
      id: 23,
      title: "React Hooks",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/React Hooks.pdf",
      pdfFileName: "React Hooks.pdf",
    },
    {
      id: 24,
      title: "SQL VS NoSQL",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/SQL VS NoSQL.pdf",
      pdfFileName: "SQL VS NoSQL.pdf",
    },
    {
      id: 25,
      title: "Serverless Computing",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Serverless Computing.pdf",
      pdfFileName: "Serverless Computing.pdf",
    },
    {
      id: 26,
      title: "Skills you Need",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Skills you Need By 2026.pdf",
      pdfFileName: "Skills you Need By 2026.pdf",
    },
    {
      id: 27,
      title: "Machines Learn Patterns",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/TensorFlow How Machines Learn Patternsv.pdf",
      pdfFileName: "TensorFlow How Machines Learn Patternsv.pdf",
    },
    {
      id: 28,
      title: "Web Performance Optimization",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/Web Performance Optimization.pdf",
      pdfFileName: "Web Performance Optimization.pdf",
    },
    {
      id: 29,
      title: "WebSockets Real-Time Communication",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/WebSockets Real-Time Communication.pdf",
      pdfFileName: "WebSockets Real-Time Communication.pdf",
    },
    {
      id: 30,
      title: "clean code principles",
      category: "full-stack",
      type: "pdf",
      url: "../../assets/pdf/clean code principles .pdf",
      pdfFileName: "clean code principles .pdf",
    },
  ];

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTimeRemaining = (date) => {
    const now = new Date();
    const target = new Date(date);
    const diffMs = target - now;
    
    if (diffMs <= 0) return "Now";
    
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''}`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''}`;
    return "Less than an hour";
  };

  const resetModal = () => {
    setStep(1);
    setName("");
    setSelectedDomain(null);
    setSelectedResource(null);
    setEmail("");
    setPhone("");
    setIsSubmitting(false);
    setNextAvailableDate(null);
    setIsWithinLimit(false);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const handleDomainSelect = (domain) => {
    setSelectedDomain(domain);
    setStep(2);
  };

  const selectResource = (resource) => {
    setSelectedResource(resource);
  };

  const getDomainTitle = (domain) => {
    return domain === "cse"
      ? "Computer Science & Engineering"
      : "Mechanical Engineering";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!name) {
      toast.error("Name is required");
      return;
    }

    if (!email) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);
    setIsWithinLimit(false);
    setNextAvailableDate(null);

    try {
      const submissionData = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        action: "pdf_download_request",
        campaign: "free_resources",
        source: "freebie-modal",
        resource: {
          id: selectedResource.id,
          title: selectedResource.title,
          pdfFileName: selectedResource.pdfFileName,
          category: selectedResource.category,
          domain: selectedDomain,
        }
      };

      console.log("Sending freebie data to backend:", submissionData);

      const response = await axios.post(
        //  "http://localhost:5000/api/send-pdf",
        "https://wrenchwisefinal.onrender.com/api/send-pdf",
        { payload: submissionData }
      );

      if (response.data.success) {
        console.log("Freebie submission successful:", response.data);
        setIsSubmitting(false);
        setStep(4);
        
        // Calculate next available date (7 days from now)
        const nextDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        setNextAvailableDate(nextDate);
      } else {
        throw new Error(response.data.message || 'Failed to send PDF to email');
      }

    } catch (error) {
      console.error("Freebie submission failed:", error);
      setIsSubmitting(false);

      // Handle 429 error (7-day limit reached)
      if (error.response?.status === 429) {
        setIsWithinLimit(true);
        
        // Extract next available date from response
        if (error.response?.data?.nextAvailableAt) {
          setNextAvailableDate(error.response.data.nextAvailableAt);
        } else {
          // If backend doesn't provide date, calculate from current time
          const nextDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
          setNextAvailableDate(nextDate);
        }
        
        // Show limit exceeded step
        setStep(5);
        return;
      }
      
      // Handle other errors
      let errorMessage = "❌ Failed to send PDF to your email. Please try again later.";
      
      if (error.message.includes("Network Error") || error.message.includes("Failed to fetch")) {
        errorMessage = "❌ Network error. Please check your internet connection.";
      } else if (error.response?.status === 500) {
        errorMessage = "❌ Server error. Please try again later.";
      } else if (error.response?.status === 400) {
        errorMessage = "❌ Invalid data. Please check your information.";
      } else if (error.response?.data?.message) {
        errorMessage = `❌ ${error.response.data.message}`;
      }
      
      toast.error(errorMessage);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center space-x-4">
              {step > 1 && step < 4 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="h-8 w-8 flex items-center justify-center hover:bg-gray-100 rounded-md transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              )}
              <h2 className="text-xl font-semibold">Get Free Resources</h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="h-8 w-8 flex items-center justify-center hover:bg-gray-100 rounded-md transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Progress Indicator */}
          <div className="px-6 py-4">
            <div className="flex items-center justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center">
                  {i < (step === 5 ? 5 : 4) && (
                    <div
                      className={`w-8 h-1 ${
                        i < step ? "bg-emerald-600" : step === 5 && i === 4 ? "bg-amber-600" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 pt-2">
            {/* Step 1: Choose Domain */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold mb-2">
                    Choose Your Domain
                  </h3>
                  <p className="text-gray-600">
                    Select the field you're interested in
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-blue-700">
                        Note: 1 resource per week limit applies
                      </p>
                      <p className="text-xs text-blue-600">
                        Each email can download only one resource every 7 days
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div
                    className="cursor-pointer hover:shadow-md transition-shadow border-2 border-gray-200 hover:border-emerald-200 rounded-lg p-4 bg-white"
                    onClick={() => handleDomainSelect("cse")}
                  >
                    <h4 className="font-semibold text-emerald-600">
                      Computer Science & Engineering
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Software development, algorithms, and AI
                    </p>
                  </div>

                  <div
                    className={`transition-shadow border-2 border-gray-200 rounded-lg p-4 bg-white ${
                      act
                        ? " hover:border-emerald-200 hover:shadow-md cursor-pointer"
                        : "bg-gray-300 cursor-not-allowed"
                    }`}
                    onClick={() => act && handleDomainSelect("mechanical")}
                  >
                    <h4
                      className={`font-semibold ${
                        act ? "text-emerald-600" : "text-gray-400"
                      }`}
                    >
                      Mechanical Engineering
                    </h4>
                    <p className="text-sm text-gray-500 mt-1">
                      Design, manufacturing, and simulation
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Select Resources */}
            {step === 2 && selectedDomain && (
              <div className="space-y-4">
                <div className="text-center mb-3">
                  <h3 className="text-lg font-semibold mb-2">
                    Select CSE PDF Resources
                  </h3>
                  <div className="flex items-center justify-center text-sm text-gray-600 mb-2">
                    <Clock className="h-4 w-4 mr-1" />
                    <span><span className="font-semibold">1 resource per week</span> limit applies</span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Choose only one resource. The next will be available after 7 days.
                  </p>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-amber-600 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-amber-700">
                        Weekly Download Limit
                      </p>
                      <p className="text-xs text-amber-600">
                        Each email can download only one resource per week. Choose wisely!
                      </p>
                    </div>
                  </div>
                </div>

                {selectedResource && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center">
                      <Check className="h-5 w-5 text-emerald-600 mr-2" />
                      <div>
                        <p className="font-medium text-emerald-700">Selected Resource:</p>
                        <p className="text-sm">{selectedResource.title}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-6 h-50 overflow-y-auto">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-5 w-5 text-emerald-600" />
                        <h4 className="font-semibold text-emerald-600">CSE</h4>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {cseResources.map((resource) => (
                        <div
                          key={resource.id}
                          className={`cursor-pointer transition-all border rounded-lg p-3 ${
                            selectedResource && selectedResource.id === resource.id
                              ? "border-emerald-500 bg-emerald-50"
                              : "border-gray-200 hover:border-emerald-200 hover:bg-gray-50"
                          }`}
                          onClick={() => selectResource(resource)}
                        >
                          <div className="flex items-start">
                            <div
                              className={`w-5 h-5 border rounded mt-0.5 mr-3 flex items-center justify-center ${
                                selectedResource && selectedResource.id === resource.id
                                  ? "bg-emerald-500 border-emerald-500"
                                  : "border-gray-300"
                              }`}
                            >
                              {selectedResource && selectedResource.id === resource.id && (
                                <Check className="h-3 w-3 text-white" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">
                                  {resource.title}
                                </span>
                                <FileText className="h-4 w-4 text-gray-400" />
                              </div>
                              <div className="flex items-center mt-1">
                                <span className="text-xs text-gray-500 px-2 py-0.5 bg-gray-100 rounded">
                                  PDF Guide
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedResource) {
                        setStep(3);
                      }
                    }}
                    disabled={!selectedResource}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2.5 px-4 rounded-md transition-colors"
                  >
                    {selectedResource 
                      ? `Continue with "${selectedResource.title}"` 
                      : "Please select a resource"}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Email Collection */}
            {step === 3 && selectedResource && (
              <div className="space-y-4">
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold mb-2">
                    Get Your Resource
                  </h3>
                  <p className="text-gray-600">
                    Enter your email to receive your selected resource
                  </p>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-amber-600 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-amber-700">
                        Weekly Limit Check
                      </p>
                      <p className="text-xs text-amber-600">
                        If you've downloaded a resource in the last 7 days, you'll need to wait
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
                  <div className="text-sm space-y-2">
                    <p>
                      <span className="font-medium">Domain:</span>{" "}
                      {getDomainTitle(selectedDomain)}
                    </p>
                    <p>
                      <span className="font-medium">Selected Resource:</span>{" "}
                      {selectedResource.title}
                    </p>
                    <p className="text-emerald-600 font-medium mt-2">
                      📧 The PDF will be sent to your email address
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="User Name *"
                      style={{textTransform:'capitalize'}}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      We'll send the PDF download link to this email
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 95******09"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      We'll only contact you if there are important updates
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending to your email...
                      </>
                    ) : (
                      <>
                        <FileText className="mr-2 h-4 w-4" />
                        Send PDF to {name ? name : "Your Email"}
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                  <Check className="h-8 w-8 text-emerald-600" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    PDF Sent Successfully!
                  </h3>
                  <p className="text-gray-600 mb-4">
                    "{selectedResource.title}" has been sent to <span className="font-semibold">{email}</span>.
                  </p>
                  
                  {nextAvailableDate && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-center mb-2">
                        <Calendar className="h-5 w-5 text-emerald-600 mr-2" />
                        <span className="font-medium text-emerald-700">Next Download Available</span>
                      </div>
                      <div className="text-lg font-semibold text-emerald-700">
                        {formatDate(nextAvailableDate)}
                      </div>
                      <div className="flex items-center justify-center mt-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-1" />
                        {formatTimeRemaining(nextAvailableDate)} from now
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        You'll be able to download another resource on this date
                      </p>
                    </div>
                  )}
                  
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700">
                      ✅ Check your inbox for the download link.
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      If missing, please check your spam folder.
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-2 text-amber-500" />
                      <span>Next download available in <span className="font-semibold">7 days</span></span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Limit Exceeded */}
            {step === 5 && isWithinLimit && (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                  <Clock className="h-8 w-8 text-amber-600" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    Download Limit Reached
                  </h3>
                  <p className="text-gray-600 mb-4">
                    You've already used your free download this week.
                  </p>
                  
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-center mb-2">
                      <Calendar className="h-5 w-5 text-amber-600 mr-2" />
                      <span className="font-medium text-amber-700">Next Available Download</span>
                    </div>
                    
                    {nextAvailableDate ? (
                      <>
                        <div className="text-2xl font-bold text-amber-700 mb-1">
                          {formatDate(nextAvailableDate)}
                        </div>
                        <div className="flex items-center justify-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-1" />
                          {formatTimeRemaining(nextAvailableDate)} remaining
                        </div>
                      </>
                    ) : (
                      <div className="text-lg font-medium text-amber-700">
                        After 7 days from your last download
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      📌 You can download <span className="font-semibold">one resource per week</span>
                    </p>
                    <p className="text-xs text-gray-500">
                      Come back later to explore more resources!
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Other Error */}
            {step === 5 && !isWithinLimit && (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                  <X className="h-8 w-8 text-red-600" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    Unable to Send PDF
                  </h3>
                  <p className="text-gray-600 mb-4">
                    We encountered an issue sending "{selectedResource.title}" to <span className="font-semibold">{email}</span>.
                  </p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700">
                      ❌ Please check your email address and try again
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      If the problem persists, try again after some time
                    </p>
                  </div>
                  <p className="text-sm text-gray-500">
                    You can also try with a different email address.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded-md transition-colors"
                  >
                    Try Again
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2.5 px-4 rounded-md transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{
          fontSize: '14px',
        }}
      />
    </>
  );
}