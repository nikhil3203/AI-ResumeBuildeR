import React from "react";
import { Link } from "react-router-dom";
import { FaBullseye, FaRocket, FaUsers, FaHeart } from "react-icons/fa";

function About() {
  return (
    <div className="bg-base-100">
      {/* Hero */}
      <section className="hero py-20 bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">About AI Resume Maker</h1>
            <p className="text-lg text-gray-400">
              We're on a mission to help job seekers create professional,
              ATS-friendly resumes using the power of Artificial Intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-400 mb-4 text-lg">
                We believe everyone deserves a chance to present their best self
                to potential employers. Traditional resume building is
                time-consuming, stressful, and often results in generic
                documents that fail to stand out.
              </p>
              <p className="text-gray-400 text-lg">
                AI Resume Maker changes that by leveraging cutting-edge AI
                technology to create personalized, professional resumes in
                minutes — not hours. Just describe yourself, and let our AI
                craft the perfect resume for you.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="stat bg-base-200 rounded-lg p-6 text-center">
                <div className="stat-value text-primary">10K+</div>
                <div className="stat-desc text-gray-400 mt-1">Resumes Created</div>
              </div>
              <div className="stat bg-base-200 rounded-lg p-6 text-center">
                <div className="stat-value text-secondary">95%</div>
                <div className="stat-desc text-gray-400 mt-1">User Satisfaction</div>
              </div>
              <div className="stat bg-base-200 rounded-lg p-6 text-center">
                <div className="stat-value text-accent">50+</div>
                <div className="stat-desc text-gray-400 mt-1">Industries Covered</div>
              </div>
              <div className="stat bg-base-200 rounded-lg p-6 text-center">
                <div className="stat-value text-info">24/7</div>
                <div className="stat-desc text-gray-400 mt-1">Available Always</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-base-200">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <FaBullseye className="text-4xl text-primary mb-3" />
                <h3 className="card-title">Accuracy</h3>
                <p className="text-gray-400">
                  Our AI generates precise, relevant content tailored to your
                  career goals and experience.
                </p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <FaRocket className="text-4xl text-secondary mb-3" />
                <h3 className="card-title">Speed</h3>
                <p className="text-gray-400">
                  Create a professional resume in minutes, not hours. Save time
                  for what matters most.
                </p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <FaUsers className="text-4xl text-accent mb-3" />
                <h3 className="card-title">Accessibility</h3>
                <p className="text-gray-400">
                  Free and easy to use for everyone, whether you're a student or
                  a seasoned professional.
                </p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <FaHeart className="text-4xl text-error mb-3" />
                <h3 className="card-title">User First</h3>
                <p className="text-gray-400">
                  Every feature we build is designed with our users in mind. Your
                  success is our priority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl font-bold text-center mb-8">Our Story</h2>
          <div className="space-y-4 text-gray-400 text-lg">
            <p>
              AI Resume Maker was born out of frustration. As developers and job
              seekers ourselves, we knew how painful it was to craft the perfect
              resume for every application. Hours spent formatting, rewriting,
              and tailoring — only to wonder if it was good enough.
            </p>
            <p>
              In 2024, we decided to combine our passion for AI and web
              development to solve this problem. Using advanced language models,
              we built a tool that understands your background and creates a
              polished, professional resume in seconds.
            </p>
            <p>
              Today, thousands of users trust AI Resume Maker to help them land
              their dream jobs. And we're just getting started.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-base-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Build Your Resume?
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Join thousands of professionals who've already created their perfect
            resume with AI.
          </p>
          <Link to="/generate-resume" className="btn btn-primary btn-lg">
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;