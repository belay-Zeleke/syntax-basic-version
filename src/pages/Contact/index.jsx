import { useState } from "react";
import axios from "axios";
import MainLayout from "../../components/layout/MainLayout";

function Contact() {
  const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000";

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/api/contact`,
        formData
      );

      setSuccess(response.data.message);

      setFormData({
        full_name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error(err);

      setError(
        "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <section className="py-24 bg-slate-50">

        <div className="container-custom">

          <div className="text-center max-w-3xl mx-auto mb-16">

            <span className="text-[#1C2A53] font-semibold uppercase tracking-wider">
              Contact Us
            </span>

            <h1 className="text-4xl lg:text-5xl font-bold mt-4 text-[#1C2A53]">
              Let's Build Something Great Together
            </h1>

            <p className="mt-6 text-slate-600">
              Tell us about your project and our team
              will get back to you shortly.
            </p>

          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* Left Side */}
            <div
              className="
                bg-gradient-to-br
                from-[#1C2A53]
                to-[#243B7A]
                text-white
                rounded-3xl
                p-10
                shadow-xl
              "
            >

              <h2 className="text-4xl font-bold">
                Let's Talk About Your Project
              </h2>

              <p className="mt-6 text-slate-300 leading-relaxed">
                Whether you need a custom web application,
                mobile app, business automation system or
                enterprise software solution, we're ready
                to help bring your ideas to life.
              </p>

              <div className="mt-10 space-y-8">

                <div>
                  <h4 className="font-semibold text-lg">
                    Email
                  </h4>

                  <p className="text-slate-300 mt-2">
                    info@syntaxsoftwaresolution.com
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Location
                  </h4>

                  <p className="text-slate-300 mt-2">
                    Addis Ababa, Ethiopia
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-lg">
                    Support
                  </h4>

                  <p className="text-slate-300 mt-2">
                    24/7 Technical Assistance
                  </p>
                </div>

              </div>

            </div>

            {/* Right Side */}
            <div
              className="
                bg-white
                p-10
                rounded-3xl
                shadow-sm
              "
            >

              {success && (
                <div
                  className="
                    mb-6
                    bg-green-50
                    border
                    border-green-200
                    text-green-700
                    p-4
                    rounded-xl
                  "
                >
                  ✅ {success}
                </div>
              )}

              {error && (
                <div
                  className="
                    mb-6
                    bg-red-50
                    border
                    border-red-200
                    text-red-700
                    p-4
                    rounded-xl
                  "
                >
                  ❌ {error}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                <div>
                  <label className="block mb-2 font-medium">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="
                      w-full
                      border
                      border-slate-300
                      rounded-xl
                      p-4
                      focus:outline-none
                      focus:ring-2
                      focus:ring-[#1C2A53]
                    "
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="
                      w-full
                      border
                      border-slate-300
                      rounded-xl
                      p-4
                      focus:outline-none
                      focus:ring-2
                      focus:ring-[#1C2A53]
                    "
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Project Details
                  </label>

                  <textarea
                    rows="6"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className="
                      w-full
                      border
                      border-slate-300
                      rounded-xl
                      p-4
                      focus:outline-none
                      focus:ring-2
                      focus:ring-[#1C2A53]
                    "
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    w-full
                    bg-[#1C2A53]
                    text-white
                    py-4
                    rounded-xl
                    font-semibold
                    hover:scale-[1.02]
                    transition
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                  "
                >
                  {loading
                    ? "Sending..."
                    : "Send Message"}
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>
    </MainLayout>
  );
}

export default Contact;