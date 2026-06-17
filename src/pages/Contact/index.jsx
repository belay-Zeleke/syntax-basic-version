import { useState } from "react";
import axios from "axios";
import MainLayout from "../../components/layout/MainLayout";

function Contact() {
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
        "http://localhost:5000/api/contact",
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
      <section className="py-24">
        <div className="container-custom max-w-3xl">

          <div className="text-center">
            <span className="text-[#1C2A53] font-semibold uppercase">
              Contact Us
            </span>

            <h1 className="text-5xl font-bold mt-4 text-[#1C2A53]">
              Let's Build Something Great Together
            </h1>

            <p className="mt-6 text-slate-600">
              Tell us about your project and our team
              will get back to you shortly.
            </p>
          </div>

          {success && (
            <div
              className="
                mt-8
                bg-green-100
                border
                border-green-300
                text-green-700
                p-4
                rounded-xl
              "
            >
              {success}
            </div>
          )}

          {error && (
            <div
              className="
                mt-8
                bg-red-100
                border
                border-red-300
                text-red-700
                p-4
                rounded-xl
              "
            >
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-12 space-y-6"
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
                bg-[#1C2A53]
                text-white
                px-8
                py-4
                rounded-xl
                hover:opacity-90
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
      </section>
    </MainLayout>
  );
}

export default Contact;