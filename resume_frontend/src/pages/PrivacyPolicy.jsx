import React from "react";

function PrivacyPolicy() {
  return (
    <div className="bg-base-100">
      <section className="hero py-20 bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-lg text-gray-400">
              Last updated: July 2026
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose prose-lg max-w-none space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
              <p className="text-gray-400">
                Welcome to AI Resume Maker. We respect your privacy and are
                committed to protecting your personal data. This privacy policy
                explains how we collect, use, and safeguard your information
                when you use our website and services.
              </p>
            </div>

            <div className="divider"></div>

            <div>
              <h2 className="text-2xl font-bold mb-4">
                2. Information We Collect
              </h2>
              <p className="text-gray-400 mb-4">
                When you use AI Resume Maker, we may collect the following
                information:
              </p>
              <ul className="list-disc pl-6 text-gray-400 space-y-2">
                <li>
                  <strong>Personal Information:</strong> Name, email address,
                  phone number, and other details you provide in your resume.
                </li>
                <li>
                  <strong>Professional Information:</strong> Work experience,
                  education, skills, certifications, and projects you include
                  in your resume.
                </li>
                <li>
                  <strong>Usage Data:</strong> Information about how you
                  interact with our website, including pages visited and
                  features used.
                </li>
                <li>
                  <strong>Login Data:</strong> Email and password when you
                  create an account.
                </li>
              </ul>
            </div>

            <div className="divider"></div>

            <div>
              <h2 className="text-2xl font-bold mb-4">
                3. How We Use Your Information
              </h2>
              <p className="text-gray-400 mb-4">
                We use the collected information for:
              </p>
              <ul className="list-disc pl-6 text-gray-400 space-y-2">
                <li>Generating your AI-powered resume</li>
                <li>Providing and improving our services</li>
                <li>Communicating with you about your account</li>
                <li>Ensuring the security of our platform</li>
                <li>Analyzing usage patterns to enhance user experience</li>
              </ul>
            </div>

            <div className="divider"></div>

            <div>
              <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
              <p className="text-gray-400">
                We implement industry-standard security measures to protect your
                personal data. Your resume data is processed locally and is not
                stored on our servers after your session ends. We use encryption
                for data in transit and follow best practices for data
                protection.
              </p>
            </div>

            <div className="divider"></div>

            <div>
              <h2 className="text-2xl font-bold mb-4">5. Data Sharing</h2>
              <p className="text-gray-400">
                We do not sell, trade, or share your personal information with
                third parties. Your resume data is used solely for generating
                your resume and is not shared with advertisers, recruiters, or
                any other external entities without your explicit consent.
              </p>
            </div>

            <div className="divider"></div>

            <div>
              <h2 className="text-2xl font-bold mb-4">6. Cookies</h2>
              <p className="text-gray-400">
                We use minimal cookies necessary for the functioning of our
                website. These include session cookies for authentication and
                preference cookies for theme settings. We do not use tracking
                cookies or third-party advertising cookies.
              </p>
            </div>

            <div className="divider"></div>

            <div>
              <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
              <p className="text-gray-400 mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 text-gray-400 space-y-2">
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Withdraw consent for data processing</li>
                <li>Request a copy of your data in a portable format</li>
              </ul>
            </div>

            <div className="divider"></div>

            <div>
              <h2 className="text-2xl font-bold mb-4">8. Contact Us</h2>
              <p className="text-gray-400">
                If you have any questions about this Privacy Policy, please
                contact us at{" "}
                <a
                  href="mailto:privacy@airesumemaker.com"
                  className="link link-primary"
                >
                  privacy@airesumemaker.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PrivacyPolicy;
