import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="bg-base-100 font-sans antialiased min-h-screen selection:bg-primary selection:text-primary-content">
      
      {/* Hero Section */}
      <section className="hero min-h-[90vh] bg-gradient-to-b from-base-200 via-base-200/50 to-base-100 relative overflow-hidden px-4">
        {/* Decorative background glow for visual depth */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="hero-content text-center z-10">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
              Create Your Perfect Resume{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                with AI
              </span>
            </h1>
            <p className="py-6 text-base sm:text-lg md:text-xl text-base-content/80 max-w-xl mx-auto leading-relaxed">
              Build a professional resume in minutes. Just describe yourself,
              and our AI will do the rest!
            </p>
            <div className="pt-2">
              <Link 
                to={"/generate-resume"} 
                className="btn btn-primary btn-md sm:btn-lg shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-base-100 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Features</h2>
            <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Feature 1 */}
            <div className="card bg-base-200/50 border border-base-content/5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="card-body items-center text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-4xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                  🚀
                </div>
                <h3 className="card-title text-xl font-bold mb-2">AI-Powered</h3>
                <p className="text-base-content/70 text-sm leading-relaxed">
                  Our AI analyzes your input and generates a tailored resume for you.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="card bg-base-200/50 border border-base-content/5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="card-body items-center text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 text-4xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                  📄
                </div>
                <h3 className="card-title text-xl font-bold mb-2">Multiple Templates</h3>
                <p className="text-base-content/70 text-sm leading-relaxed">
                  Choose from a variety of professionally designed resume templates.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="card bg-base-200/50 border border-base-content/5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="card-body items-center text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 text-4xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                  💼
                </div>
                <h3 className="card-title text-xl font-bold mb-2">Job-Specific Resumes</h3>
                <p className="text-base-content/70 text-sm leading-relaxed">
                  Optimize your resume for specific job roles and industries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-base-100 to-base-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What Our Users Say</h2>
            <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Testimonial 1 */}
            <div className="card bg-base-100 border border-base-content/5 shadow-md hover:shadow-lg transition-all duration-300">
              <div className="card-body p-6 md:p-8 justify-between">
                <p className="text-base-content/80 italic text-sm md:text-base leading-relaxed">
                  "This AI resume maker saved me so much time! My resume looks professional and got me multiple interviews."
                </p>
                <div className="flex items-center mt-6 pt-4 border-t border-base-content/5">
                  <div className="avatar ring-2 ring-primary/20 rounded-full">
                    <div className="w-12 h-12 rounded-full">
                      <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="User John Doe" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-base-content">John Doe</h4>
                    <p className="text-xs text-base-content/60">Software Engineer</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="card bg-base-100 border border-base-content/5 shadow-md hover:shadow-lg transition-all duration-300">
              <div className="card-body p-6 md:p-8 justify-between">
                <p className="text-base-content/80 italic text-sm md:text-base leading-relaxed">
                  "I love the templates and the ease of use. Highly recommend this tool to anyone looking for a job."
                </p>
                <div className="flex items-center mt-6 pt-4 border-t border-base-content/5">
                  <div className="avatar ring-2 ring-secondary/20 rounded-full">
                    <div className="w-12 h-12 rounded-full">
                      <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="User Jane Smith" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-base-content">Jane Smith</h4>
                    <p className="text-xs text-base-content/60">Marketing Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-base-300 text-base-content/80 border-t border-base-content/5">
        <div className="container mx-auto px-4 py-12 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
            <div className="space-y-3">
              <h4 className="font-bold tracking-wider text-base-content uppercase text-sm">AI Resume Maker</h4>
              <p className="text-sm text-base-content/70 leading-relaxed max-w-xs">
                Your go-to tool for creating professional resumes with AI.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <h4 className="font-bold tracking-wider text-base-content uppercase text-sm">Quick Links</h4>
              <a href="#" className="link link-hover text-sm text-base-content/70 hover:text-primary transition-colors">About Us</a>
              <a href="#" className="link link-hover text-sm text-base-content/70 hover:text-primary transition-colors">Features</a>
              <a href="#" className="link link-hover text-sm text-base-content/70 hover:text-primary transition-colors">Contact</a>
            </div>
            <div className="flex flex-col gap-2.5">
              <h4 className="font-bold tracking-wider text-base-content uppercase text-sm">Legal</h4>
              <a href="#" className="link link-hover text-sm text-base-content/70 hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="link link-hover text-sm text-base-content/70 hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
          <div className="mt-12 pt-6 border-t border-base-content/5 text-center text-xs text-base-content/50">
            &copy; {new Date().getFullYear()} AI Resume Maker. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;




// import React from "react";
// import { Link } from "react-router-dom";

// const LandingPage = () => {
//   return (
//     <div className="bg-base-100">
//       {/* Hero Section */}
//       <section className="hero min-h-screen bg-base-200">
//         <div className="hero-content text-center">
//           <div className="max-w-2xl">
//             <h1 className="text-5xl font-bold">
//               Create Your Perfect Resume with AI
//             </h1>
//             <p className="py-6 text-lg">
//               Build a professional resume in minutes. Just describe yourself,
//               and our AI will do the rest!
//             </p>
//             <Link to={"/generate-resume"} className="btn btn-primary">
//               Get Started
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 bg-base-100">
//         <div className="container mx-auto px-4">
//           <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="card bg-base-200 shadow-xl">
//               <div className="card-body items-center text-center">
//                 <div className="text-4xl mb-4">🚀</div>
//                 <h3 className="card-title">AI-Powered</h3>
//                 <p>Our AI analyzes your input and generates a tailored resume for you.</p>
//               </div>
//             </div>
//             <div className="card bg-base-200 shadow-xl">
//               <div className="card-body items-center text-center">
//                 <div className="text-4xl mb-4">📄</div>
//                 <h3 className="card-title">Multiple Templates</h3>
//                 <p>Choose from a variety of professionally designed resume templates.</p>
//               </div>
//             </div>
//             <div className="card bg-base-200 shadow-xl">
//               <div className="card-body items-center text-center">
//                 <div className="text-4xl mb-4">💼</div>
//                 <h3 className="card-title">Job-Specific Resumes</h3>
//                 <p>Optimize your resume for specific job roles and industries.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section className="py-20 bg-base-200">
//         <div className="container mx-auto px-4">
//           <h2 className="text-4xl font-bold text-center mb-12">What Our Users Say</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             <div className="card bg-base-100 shadow-xl">
//               <div className="card-body">
//                 <p>"This AI resume maker saved me so much time! My resume looks professional and got me multiple interviews."</p>
//                 <div className="flex items-center mt-4">
//                   <div className="avatar">
//                     <div className="w-12 rounded-full">
//                       <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="User" />
//                     </div>
//                   </div>
//                   <div className="ml-4">
//                     <h4 className="font-bold">John Doe</h4>
//                     <p>Software Engineer</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="card bg-base-100 shadow-xl">
//               <div className="card-body">
//                 <p>"I love the templates and the ease of use. Highly recommend this tool to anyone looking for a job."</p>
//                 <div className="flex items-center mt-4">
//                   <div className="avatar">
//                     <div className="w-12 rounded-full">
//                       <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="User" />
//                     </div>
//                   </div>
//                   <div className="ml-4">
//                     <h4 className="font-bold">Jane Smith</h4>
//                     <p>Marketing Specialist</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="footer p-10 bg-base-200 text-base-content">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div>
//               <h4 className="footer-title">AI Resume Maker</h4>
//               <p>Your go-to tool for creating professional resumes with AI.</p>
//             </div>
//             <div className="flex flex-col gap-2">
//               <h4 className="footer-title">Quick Links</h4>
//               <a href="#" className="link link-hover">About Us</a>
//               <a href="#" className="link link-hover">Features</a>
//               <a href="#" className="link link-hover">Contact</a>
//             </div>
//             <div className="flex flex-col gap-2">
//               <h4 className="footer-title">Legal</h4>
//               <a href="#" className="link link-hover">Privacy Policy</a>
//               <a href="#" className="link link-hover">Terms of Service</a>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;
