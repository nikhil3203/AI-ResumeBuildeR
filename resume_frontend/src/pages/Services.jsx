import React from "react";
import { Link } from "react-router-dom";
import {
  FaBrain,
  FaFileAlt,
  FaDownload,
  FaPencilAlt,
  FaMagic,
  FaBriefcase,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaBrain className="text-5xl text-primary" />,
      title: "AI Resume Generation",
      description:
        "Simply describe your background, skills, and experience in plain text. Our AI will analyze your input and generate a complete, professional resume with proper formatting, section organization, and industry-relevant keywords.",
    },
    {
      icon: <FaFileAlt className="text-5xl text-secondary" />,
      title: "Multiple Resume Templates",
      description:
        "Choose from a variety of professionally designed templates. Whether you prefer a clean, minimalist design or a bold, creative layout — we have templates that suit every industry and role.",
    },
    {
      icon: <FaPencilAlt className="text-5xl text-accent" />,
      title: "Easy Editing & Customization",
      description:
        "After the AI generates your resume, you have full control. Edit any section — personal info, experience, education, skills, projects — using our intuitive form-based editor. Fine-tune every detail before downloading.",
    },
    {
      icon: <FaDownload className="text-5xl text-info" />,
      title: "PDF Download",
      description:
        "Download your finished resume as a high-quality PDF with a single click. Your resume will be perfectly formatted and ready to submit to employers, upload to job portals, or print for interviews.",
    },
    {
      icon: <FaMagic className="text-5xl text-warning" />,
      title: "ATS-Friendly Formatting",
      description:
        "Our resumes are designed to pass Applicant Tracking Systems (ATS). Proper headings, clean structure, and keyword optimization ensure your resume gets seen by recruiters, not filtered out by software.",
    },
    {
      icon: <FaBriefcase className="text-5xl text-error" />,
      title: "Job-Specific Optimization",
      description:
        "Tailor your resume for specific roles and industries. Whether you're applying for a software engineering position, marketing role, or data science job, our AI adapts the content to match the requirements.",
    },
  ];

  return (
    <div className="bg-base-100">
      {/* Hero */}
      <section className="hero py-20 bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">Our Services</h1>
            <p className="text-lg text-gray-400">
              Everything you need to create a standout resume that lands
              interviews. Powered by AI, designed for you.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="card bg-base-200 shadow-xl hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="card-body items-center text-center">
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="card-title text-xl mb-2">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-base-200">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            <div className="flex flex-col items-center text-center max-w-xs">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-2xl font-bold text-primary-content mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Describe Yourself</h3>
              <p className="text-gray-400">
                Write a brief description of your background, skills, and career
                goals in plain text.
              </p>
            </div>
            <div className="hidden md:flex items-center">
              <div className="w-20 h-0.5 bg-gray-600"></div>
              <div className="text-gray-600 text-2xl">→</div>
            </div>
            <div className="flex flex-col items-center text-center max-w-xs">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-2xl font-bold text-secondary-content mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">AI Generates Resume</h3>
              <p className="text-gray-400">
                Our AI processes your input and creates a complete, structured
                resume with all sections filled.
              </p>
            </div>
            <div className="hidden md:flex items-center">
              <div className="w-20 h-0.5 bg-gray-600"></div>
              <div className="text-gray-600 text-2xl">→</div>
            </div>
            <div className="flex flex-col items-center text-center max-w-xs">
              <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-2xl font-bold text-accent-content mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Edit & Download</h3>
              <p className="text-gray-400">
                Review, customize any detail, and download your polished resume
                as a PDF — ready to submit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Start Building Your Resume Now
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            It takes less than 5 minutes. No sign-up required to try it out.
          </p>
          <Link to="/generate-resume" className="btn btn-primary btn-lg">
            Generate My Resume
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Services;
