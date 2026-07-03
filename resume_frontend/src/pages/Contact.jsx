import React, { useState } from "react";
import toast from "react-hot-toast";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields!");
      return;
    }

    setLoading(true);
    // Simulate form submission
    setTimeout(() => {
      toast.success("Message sent successfully! We'll get back to you soon. 🎉", {
        duration: 3000,
        position: "top-center",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-base-100">
      {/* Hero */}
      <section className="hero py-20 bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg text-gray-400">
              Have questions, feedback, or need help? We'd love to hear from
              you. Reach out and we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">
                        Full Name <span className="text-error">*</span>
                      </span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="John Doe"
                      className="input input-bordered w-full bg-base-100"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">
                        Email <span className="text-error">*</span>
                      </span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      className="input input-bordered w-full bg-base-100"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Subject</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="What's this about?"
                      className="input input-bordered w-full bg-base-100"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">
                        Message <span className="text-error">*</span>
                      </span>
                    </label>
                    <textarea
                      name="message"
                      placeholder="Type your message here..."
                      className="textarea textarea-bordered w-full h-32 bg-base-100"
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full"
                  >
                    {loading && (
                      <span className="loading loading-spinner"></span>
                    )}
                    <FaPaperPlane className="mr-2" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                <p className="text-gray-400 text-lg mb-8">
                  Whether you have a question about features, pricing, or
                  anything else — our team is ready to answer all your questions.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <FaEnvelope className="text-primary-content" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Email Us</h3>
                    <p className="text-gray-400">support@airesumermaker.com</p>
                    <p className="text-gray-500 text-sm">
                      We reply within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <FaPhone className="text-secondary-content" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Call Us</h3>
                    <p className="text-gray-400">+91 98765 43210</p>
                    <p className="text-gray-500 text-sm">
                      Mon - Fri, 9AM to 6PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-accent-content" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Visit Us</h3>
                    <p className="text-gray-400">
                      123 Tech Park, Sector 62
                    </p>
                    <p className="text-gray-400">Noida, UP 201309, India</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-bold text-lg mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="btn btn-circle btn-outline btn-sm"
                  >
                    <FaGithub className="text-lg" />
                  </a>
                  <a
                    href="#"
                    className="btn btn-circle btn-outline btn-sm"
                  >
                    <FaLinkedin className="text-lg" />
                  </a>
                  <a
                    href="#"
                    className="btn btn-circle btn-outline btn-sm"
                  >
                    <FaTwitter className="text-lg" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-base-200">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <div className="collapse collapse-plus bg-base-100">
              <input type="radio" name="faq-accordion" defaultChecked />
              <div className="collapse-title text-lg font-medium">
                Is AI Resume Maker free to use?
              </div>
              <div className="collapse-content">
                <p className="text-gray-400">
                  Yes! You can generate and download your resume completely free
                  of charge. We believe everyone deserves access to professional
                  resume-building tools.
                </p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-100">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium">
                How does the AI generate my resume?
              </div>
              <div className="collapse-content">
                <p className="text-gray-400">
                  Our AI uses advanced language models to analyze your
                  description and generate structured resume content. It
                  understands context, identifies relevant skills, and organizes
                  information into professional resume sections.
                </p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-100">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium">
                Can I edit the resume after it's generated?
              </div>
              <div className="collapse-content">
                <p className="text-gray-400">
                  Absolutely! After the AI generates your resume, you can edit
                  every section using our built-in form editor. Add, remove, or
                  modify any information before downloading.
                </p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-100">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium">
                What format is the downloaded resume in?
              </div>
              <div className="collapse-content">
                <p className="text-gray-400">
                  Your resume is downloaded as a high-quality PDF file that's
                  ready to submit to employers, upload to job portals, or print
                  for in-person interviews.
                </p>
              </div>
            </div>

            <div className="collapse collapse-plus bg-base-100">
              <input type="radio" name="faq-accordion" />
              <div className="collapse-title text-lg font-medium">
                Is my data safe and private?
              </div>
              <div className="collapse-content">
                <p className="text-gray-400">
                  Yes, we take your privacy seriously. Your personal information
                  is only used to generate your resume and is not stored on our
                  servers or shared with any third parties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
