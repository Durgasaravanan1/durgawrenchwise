import React, { useState } from "react";
import { X, CheckCircle } from "lucide-react";

const Form = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [showSuccess, setShowSuccess] = useState(false);

  if (!isOpen && !showSuccess) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Submitted:", formData);

    // show success popup
    setShowSuccess(true);

    // reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
    });

    // close everything after 2 sec
    setTimeout(() => {
      setShowSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-white/30">
      {/* ================= SUCCESS POPUP ================= */}
      {showSuccess ? (
        <div className="bg-white rounded-xl w-full max-w-sm p-8 shadow-2xl text-center animate-fade-in">
          <CheckCircle className="h-14 w-14 text-emerald-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Successfully Enrolled!</h3>
          <p className="text-gray-600">
            We’ll contact you shortly with more details.
          </p>
        </div>
      ) : (
        /* ================= FORM ================= */
        <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-2xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          >
            <X />
          </button>

          <h3 className="text-2xl font-bold mb-6 text-center">
            Enroll Now
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white w-full py-3 rounded-lg font-medium"
            >
              Submit
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Form;
