// import React from "react";
// import { Link } from "react-router-dom";
// import { FaBrain, FaFileAlt, FaBriefcase, FaArrowRight, FaStar, FaCheckCircle, FaUserShield } from "react-icons/fa";

// const LandingPage = () => {
//   return (
//     <div className="bg-base-100 font-sans antialiased min-h-screen selection:bg-primary selection:text-primary-content overflow-x-hidden">
      
//       {/* Hero Section with Advanced Interactive Elements */}
//       <section className="hero min-h-[95vh] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/70 via-base-100 to-base-100 relative overflow-hidden px-4 sm:px-6 lg:px-8 flex items-center justify-center">
//         {/* Decorative Grid Pattern Background */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
        
//         {/* Dynamic Glowing Blurs for High Tech Vibe */}
//         <div className="absolute top-12 left-1/4 w-[250px] h-[250px] md:w-[450px] md:h-[450px] bg-primary/10 rounded-full blur-[80px] pointer-events-none animate-pulse duration-1000" />
//         <div className="absolute bottom-12 right-1/4 w-[200px] h-[200px] md:w-[350px] md:h-[350px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
        
//         <div className="hero-content text-center z-10 w-full max-w-4xl mx-auto">
//           <div className="flex flex-col items-center">
            
//             {/* Pill Notification Badge */}
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-6 animate-bounce">
//               <span className="flex h-2 w-2 rounded-full bg-primary animate-ping"></span>
//               Next-Gen AI Resume Engine v2.0 is Live
//             </div>

//             <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-base-content max-w-3xl">
//               Create Your Perfect Resume{" "}
//               <span className="bg-gradient-to-r from-primary via-indigo-600 to-secondary bg-clip-text text-transparent drop-shadow-sm">
//                 With Next-Gen AI
//               </span>
//             </h1>
            
//             <p className="py-6 text-base sm:text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto leading-relaxed font-medium">
//               Build an ATS-optimized, elite professional resume in minutes. Just dump your rough project highlights or experience notes, and our system fine-tunes the absolute rest.
//             </p>
            
//             {/* Interactive Call to Action Panel */}
//             <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
//               <Link 
//                 to="/generate-resume" 
//                 className="btn btn-primary btn-md sm:btn-lg px-8 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 text-white font-bold flex items-center gap-2 group w-full sm:w-auto"
//               >
//                 Get Started Free <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
//               </Link>
//               <a 
//                 href="#features" 
//                 className="btn btn-ghost btn-md sm:btn-lg px-6 rounded-2xl border border-base-300/80 bg-base-100/50 backdrop-blur-md text-base-content/80 hover:bg-base-200 w-full sm:w-auto"
//               >
//                 Explore Features
//               </a>
//             </div>

//             {/* Social Trust Metrics Strip */}
//             <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-base-content/50">
//               <span className="flex items-center gap-1.5"><FaCheckCircle className="text-success" /> ATS-Compliant Layouts</span>
//               <span className="flex items-center gap-1.5"><FaUserShield className="text-info" /> Secure Data Privacy</span>
//               <span className="flex items-center gap-1.5">⚡ No Complex Layout Grids Required</span>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Features Grid Layout Section */}
//       <section id="features" className="py-20 md:py-28 bg-base-100 relative border-t border-base-200">
//         <div className="container mx-auto px-4 max-w-6xl">
//           <div className="text-center mb-16 max-w-xl mx-auto">
//             <h2 className="text-3xl md:text-5xl font-black tracking-tight text-base-content">
//               Engineered for High-Impact Resumes
//             </h2>
//             <p className="text-sm md:text-base text-base-content/60 mt-3 font-medium">
//               Skip the manual bullet formatting loop. Let AI instantly structures your timeline.
//             </p>
//             <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto mt-5 rounded-full" />
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
//             {/* Feature 1 - AI Generation */}
//             <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
//               <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//               <div className="card-body items-start text-left p-8">
//                 <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
//                   <FaBrain />
//                 </div>
//                 <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-primary transition-colors">
//                   AI-Powered Phrasing
//                 </h3>
//                 <p className="text-base-content/65 text-sm leading-relaxed font-medium">
//                   Converts standard, dry sentence snippets into high impact professional action statements tailored explicitly to match recruiter metrics.
//                 </p>
//               </div>
//             </div>

//             {/* Feature 2 - Single Page Templates */}
//             <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
//               <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//               <div className="card-body items-start text-left p-8">
//                 <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
//                   <FaFileAlt />
//                 </div>
//                 <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-secondary transition-colors">
//                   Premium Clean Templates
//                 </h3>
//                 <p className="text-base-content/65 text-sm leading-relaxed font-medium">
//                   Standardized clean single-page formats tailored precisely after standard corporate requirements. High readability ratios guaranteed.
//                 </p>
//               </div>
//             </div>

//             {/* Feature 3 - Role Optimization */}
//             <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
//               <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//               <div className="card-body items-start text-left p-8">
//                 <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
//                   <FaBriefcase />
//                 </div>
//                 <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-accent transition-colors">
//                   Job-Specific Architecture
//                 </h3>
//                 <p className="text-base-content/65 text-sm leading-relaxed font-medium">
//                   Keywords alignment targets specified technology domains (such as MERN Stack, AI Development, or DevOps) for passing recruiter tracking hurdles.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Premium Split Testimonials Section */}
//       <section className="py-20 md:py-28 bg-gradient-to-b from-base-100 to-base-200/40 relative">
//         <div className="container mx-auto px-4 max-w-5xl">
//           <div className="text-center mb-16 max-w-md mx-auto">
//             <h2 className="text-3xl md:text-4xl font-black tracking-tight text-base-content">
//               Validated By Top Engineers
//             </h2>
//             <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
//             {/* Testimonial 1 */}
//             <div className="card bg-base-100 border border-base-200 shadow-md p-2 hover:shadow-lg transition-all duration-300 rounded-2xl">
//               <div className="card-body p-6 md:p-8 justify-between">
//                 <div className="flex gap-1 text-warning mb-4">
//                   {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
//                 </div>
//                 <p className="text-base-content/80 italic text-sm md:text-base leading-relaxed font-medium">
//                   "This AI resume maker completely bypassed the text bullet alignment hassle. The summary generated matched exact developer roles and saved hours."
//                 </p>
//                 <div className="flex items-center mt-6 pt-5 border-t border-base-200">
//                   <div className="avatar ring-2 ring-primary/20 rounded-full shrink-0">
//                     <div className="w-12 h-12 rounded-full">
//                       <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="Harshal Katiyar" />
//                     </div>
//                   </div>
//                   <div className="ml-4">
//                     <h4 className="font-extrabold text-base-content text-sm md:text-base">John Doe</h4>
//                     <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mt-0.5">Software Engineer</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Testimonial 2 */}
//             <div className="card bg-base-100 border border-base-200 shadow-md p-2 hover:shadow-lg transition-all duration-300 rounded-2xl">
//               <div className="card-body p-6 md:p-8 justify-between">
//                 <div className="flex gap-1 text-warning mb-4">
//                   {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
//                 </div>
//                 <p className="text-base-content/80 italic text-sm md:text-base leading-relaxed font-medium">
//                   "Clean formatting framework structure! No multi-page text breaks or overlapping block bugs when saving files to PDF sheets."
//                 </p>
//                 <div className="flex items-center mt-6 pt-5 border-t border-base-200">
//                   <div className="avatar ring-2 ring-secondary/20 rounded-full shrink-0">
//                     <div className="w-12 h-12 rounded-full">
//                       <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="User Specialist" />
//                     </div>
//                   </div>
//                   <div className="ml-4">
//                     <h4 className="font-extrabold text-base-content text-sm md:text-base">Jane Smith</h4>
//                     <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mt-0.5">Marketing Specialist</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Premium Unified Modern Footer */}
//       <footer className="bg-base-200 text-base-content/80 border-t border-base-300 relative">
//         <div className="container mx-auto px-4 py-16 max-w-6xl">
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
            
//             <div className="space-y-4 sm:col-span-2 md:col-span-2">
//               <h4 className="font-black tracking-tight text-xl bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
//                 AI RESUME BUILDER
//               </h4>
//               <p className="text-sm text-base-content/60 leading-relaxed max-w-sm font-medium">
//                 Accelerating developer profiling through automated structuring frameworks. Build elite level resumes instantly.
//               </p>
//             </div>
            
//             <div className="flex flex-col gap-3">
//               <h4 className="font-bold tracking-wider text-base-content uppercase text-xs">Product Platform</h4>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Platform Features</a>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">ATS Scoring Grid</a>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">System Status</a>
//             </div>
            
//             <div className="flex flex-col gap-3">
//               <h4 className="font-bold tracking-wider text-base-content uppercase text-xs">Legal Metrics</h4>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Privacy Policy</a>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Terms of Service</a>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Security Pillars</a>
//             </div>

//           </div>
          
//           <div className="mt-16 pt-8 border-t border-base-content/5 text-center text-xs font-semibold text-base-content/40 tracking-wide">
//             &copy; {new Date().getFullYear()} AI Resume Engine. All enterprise parameters locked.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { FaBrain, FaFileAlt, FaBriefcase, FaArrowRight, FaStar, FaCheckCircle, FaUserShield, FaTerminal, FaLayersGroup, FaLightbulb } from "react-icons/fa";

// const LandingPage = () => {
//   // 1. JS Interactive State: Feature filter system
//   const [activeTab, setActiveTab] = useState("all");
  
//   // 2. JS Interactive State: Real-time user text translation preview simulation
//   const [inputText, setInputText] = useState("Built an express backend with node and added some logs.");
//   const [isTransforming, setIsTransforming] = useState(false);
//   const [outputText, setOutputText] = useState("Architected a high-throughput REST API using Node.js & Express, implementing structured Winston logging middleware to optimize troubleshooting metrics by 35%.");

//   // 3. JS Counter logic for trust system
//   const [count, setCount] = useState(1420);
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCount((prev) => (prev < 1580 ? prev + 1 : prev));
//     }, 40);
//     return () => clearInterval(interval);
//   }, []);

//   const handleSimulateTransform = () => {
//     setIsTransforming(true);
//     setTimeout(() => {
//       setIsTransforming(false);
//     }, 850);
//   };

//   const featureCards = [
//     { id: "ai", category: "core", icon: <FaBrain />, title: "AI-Powered Phrasing", desc: "Converts dry sentence logs into clear metrics-driven action hooks." },
//     { id: "tmpl", category: "design", icon: <FaFileAlt />, title: "Frosted Templates", desc: "Single-page layouts optimized exclusively for parsing structural algorithms." },
//     { id: "arch", category: "core", icon: <FaBriefcase />, title: "Targeted Architecture", desc: "Balances keywords seamlessly across tech domains and operational stacks." }
//   ];

//   const filteredFeatures = activeTab === "all" ? featureCards : featureCards.filter(f => f.category === activeTab);

//   return (
//     <div className="bg-[#080b11] text-slate-100 font-sans antialiased min-h-screen selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
//       {/* Dynamic Aurora Glow Layers */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-indigo-600/10 via-purple-600/5 to-transparent blur-[120px] pointer-events-none z-0" />

//       {/* Glass Header */}
//       <header className="w-full border-b border-slate-800/40 bg-[#080b11]/60 backdrop-blur-xl sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
//               <span className="text-xs font-black text-white">AI</span>
//             </div>
//             <span className="font-black tracking-wider text-sm bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">RESUME.ENGINE</span>
//           </div>
//           <div className="flex items-center gap-4">
//             <Link to="/generate-resume" className="px-4 py-1.5 text-xs font-bold border border-slate-800 rounded-xl bg-slate-900/40 backdrop-blur-md text-slate-300 hover:text-white hover:border-slate-700 transition-all">
//               Console Dashboard
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-16 z-10">
//         <div className="max-w-4xl mx-auto text-center">
          
//           {/* Glass Badging */}
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 text-xs font-medium mb-8 backdrop-blur-md shadow-inner">
//             <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
//             V2.5 Engine Deployment Active
//           </div>

//           <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-white">
//             Build high-throughput <br />
//             <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
//               resumes via generative structures.
//             </span>
//           </h1>

//           <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
//             Ditch manual text indentation blocks. Pass unorganized raw telemetry or framework text summaries, and let our system design clean, single-page print pipelines.
//           </p>

//           {/* Premium Glassmorphic Master Buttons */}
//           <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
//             <Link 
//               to="/generate-resume" 
//               className="relative group px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500/90 to-purple-600/90 hover:from-indigo-500 hover:to-purple-600 text-white font-bold text-base shadow-xl shadow-indigo-500/10 backdrop-blur-md border border-indigo-400/30 hover:border-indigo-400/50 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto text-center overflow-hidden"
//             >
//               <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
//               <span className="flex items-center justify-center gap-2">
//                 Generate Instantly <FaArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
//               </span>
//             </Link>

//             <a 
//               href="#interactive-demo" 
//               className="px-8 py-4 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-lg text-slate-300 font-bold text-base hover:bg-slate-900/80 hover:text-white hover:border-slate-700 transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto text-center block shadow-lg shadow-black/20"
//             >
//               Try Sandbox Engine
//             </a>
//           </div>

//           {/* JS Loaded Live Stats Counter strip */}
//           <div className="mt-16 flex items-center justify-center gap-6 text-xs font-mono tracking-wider text-slate-500 uppercase">
//             <div className="flex items-center gap-2">
//               <span className="text-indigo-400 font-bold bg-indigo-950/40 px-2 py-0.5 border border-indigo-900/50 rounded-md">{count}+</span> Resumes Built Today
//             </div>
//             <span className="text-slate-800">|</span>
//             <div className="flex items-center gap-1.5"><FaCheckCircle className="text-emerald-500/70" /> ATS Compliant Layouts</div>
//           </div>

//         </div>
//       </section>

//       {/* JS Feature 1: Interactive Sandbox Compiler Section */}
//       <section id="interactive-demo" className="py-16 border-t border-slate-900 bg-[#06080d]/60 relative z-10">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="border border-slate-800/80 rounded-2xl bg-slate-950/60 overflow-hidden shadow-2xl shadow-black/40 backdrop-blur-xl">
//             {/* Window Frame Header */}
//             <div className="bg-slate-900/80 px-4 py-3 border-b border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
//               <div className="flex items-center gap-2">
//                 <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
//                 <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
//                 <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
//                 <span className="ml-2 flex items-center gap-1 text-slate-400"><FaTerminal className="text-slate-500" /> prompt_compiler.sh</span>
//               </div>
//               <span>Status: Ready</span>
//             </div>
            
//             {/* Transformer Workspace */}
//             <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[180px]">
//               <div className="flex flex-col justify-between">
//                 <div>
//                   <label className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-2">Input Raw Metrics</label>
//                   <textarea 
//                     className="w-full bg-slate-900/30 border border-slate-800 rounded-xl p-3 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50 resize-none font-medium leading-relaxed"
//                     rows={3}
//                     value={inputText}
//                     onChange={(e) => setInputText(e.target.value)}
//                   />
//                 </div>
//                 <button 
//                   onClick={handleSimulateTransform}
//                   className="mt-4 px-4 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 hover:bg-indigo-500/20 text-indigo-300 text-xs font-bold transition-all flex items-center justify-center gap-2"
//                 >
//                   <FaLightbulb /> {isTransforming ? "Processing Framework Hooks..." : "Refine Action Strings"}
//                 </button>
//               </div>

//               <div className="bg-slate-900/10 border border-slate-900 rounded-xl p-4 flex flex-col justify-between relative overflow-hidden">
//                 <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/40" />
//                 <div>
//                   <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block mb-2">Compiled Production Hook</span>
//                   <p className={`text-sm leading-relaxed text-slate-300 font-medium transition-all duration-300 ${isTransforming ? "opacity-30 blur-xs" : "opacity-100"}`}>
//                     {outputText}
//                   </p>
//                 </div>
//                 <span className="text-[9px] font-mono text-emerald-400/60 mt-4 block">✓ Structured ATS Validation Passed</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* JS Feature 2: Filterable Features Grid */}
//       <section className="py-24 border-t border-slate-900 bg-[#080b11]">
//         <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
//           <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
//             <div>
//               <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">System Core Capabilities</h2>
//               <p className="text-slate-400 text-sm mt-1">Isolate system features via interactive control switches.</p>
//             </div>
            
//             {/* Premium Glass Segmented Tabs Switch */}
//             <div className="p-1 rounded-xl bg-slate-950/80 border border-slate-800/80 flex gap-1 backdrop-blur-md">
//               {["all", "core", "design"].map((tab) => (
//                 <button
//                   key={tab}
//                   onClick={() => setActiveTab(tab)}
//                   className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === tab ? "bg-slate-800 text-white border border-slate-700/60 shadow-inner" : "text-slate-500 hover:text-slate-300"}`}
//                 >
//                   {tab}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Cards Render Pipeline */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {filteredFeatures.map((item) => (
//               <div key={item.id} className="border border-slate-900 bg-slate-950/30 rounded-2xl p-6 hover:border-slate-800 hover:bg-slate-950/60 transition-all duration-300 group flex flex-col justify-between">
//                 <div>
//                   <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center text-base group-hover:text-indigo-400 transition-colors">
//                     {item.icon}
//                   </div>
//                   <h3 className="text-base font-bold text-slate-200 mt-4 group-hover:text-white">{item.title}</h3>
//                   <p className="text-slate-400 text-xs mt-2 leading-relaxed font-medium">{item.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* Corporate Monospaced Footer */}
//       <footer className="border-t border-slate-900 bg-[#06080d] text-slate-600 font-mono text-[11px]">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
//           <span>RESUME.ENGINE PARAMS LOCKED © {new Date().getFullYear()}</span>
//           <div className="flex gap-4 text-slate-500">
//             <a href="#" className="hover:text-slate-300">PRIVACY_POLICY</a>
//             <a href="#" className="hover:text-slate-300">TERMS_OF_SERVICE</a>
//           </div>
//         </div>
//       </footer>

//     </div>
//   );
// };

// export default LandingPage;




// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaBrain, FaFileAlt, FaBriefcase, FaArrowRight, FaStar, FaCheckCircle, FaUserShield } from "react-icons/fa";

// const LandingPage = () => {
//   const navigate = useNavigate();

//   // Mock Authentication State (Aap isko apne actual auth state ya localStorage check se replace kar sakte hain)
//   const isLoggedIn = false; 

//   const handleGetStartedClick = (e) => {
//     // Agar authenticated nahi hai, to action lock karke login screen par bhej dega
//     if (!isLoggedIn) {
//       e.preventDefault();
//       navigate("/login"); 
//     }
//   };

//   return (
//     <div className="bg-base-100 font-sans antialiased min-h-screen selection:bg-primary selection:text-primary-content overflow-x-hidden">
      
//       {/* Hero Section */}
//       <section className="hero min-h-[95vh] bg-base-100 relative overflow-hidden px-4 sm:px-6 lg:px-8 flex items-center justify-center">
//         {/* Decorative Grid Pattern Background */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
        
//         <div className="hero-content text-center z-10 w-full max-w-4xl mx-auto">
//           <div className="flex flex-col items-center">
            
//             <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-base-content max-w-3xl">
//               Create Your Perfect Resume{" "}
//               <span className="bg-gradient-to-r from-primary via-indigo-600 to-secondary bg-clip-text text-transparent drop-shadow-sm">
//                 With Next-Gen AI
//               </span>
//             </h1>
            
//             <p className="py-6 text-base sm:text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto leading-relaxed font-medium">
//               Build an ATS-optimized, elite professional resume in minutes. Just dump your rough project highlights or experience notes, and our system fine-tunes the absolute rest.
//             </p>
            
//             {/* Interactive Call to Action Panel */}
//             <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
//               <Link 
//                 to="/generate-resume" 
//                 onClick={handleGetStartedClick}
//                 className="btn btn-primary btn-md sm:btn-lg px-8 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 text-white font-bold flex items-center gap-2 group w-full sm:w-auto"
//               >
//                 Get Started Free <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
//               </Link>
//               <a 
//                 href="#features" 
//                 className="btn btn-ghost btn-md sm:btn-lg px-6 rounded-2xl border border-base-300/80 bg-base-100/50 backdrop-blur-md text-base-content/80 hover:bg-base-200 w-full sm:w-auto"
//               >
//                 Explore Features
//               </a>
//             </div>

//             {/* Social Trust Metrics Strip */}
//             <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-base-content/50">
//               <span className="flex items-center gap-1.5"><FaCheckCircle className="text-success" /> ATS-Compliant Layouts</span>
//               <span className="flex items-center gap-1.5"><FaUserShield className="text-info" /> Secure Data Privacy</span>
//               <span className="flex items-center gap-1.5">⚡ No Complex Layout Grids Required</span>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Features Grid Layout Section */}
//       <section id="features" className="py-20 md:py-28 bg-base-100 relative border-t border-base-200">
//         <div className="container mx-auto px-4 max-w-6xl">
//           <div className="text-center mb-16 max-w-xl mx-auto">
//             <h2 className="text-3xl md:text-5xl font-black tracking-tight text-base-content">
//               Engineered for High-Impact Resumes
//             </h2>
//             <p className="text-sm md:text-base text-base-content/60 mt-3 font-medium">
//               Skip the manual bullet formatting loop. Let AI instantly structures your timeline.
//             </p>
//             <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto mt-5 rounded-full" />
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
//             {/* Feature 1 - AI Generation */}
//             <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
//               <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//               <div className="card-body items-start text-left p-8">
//                 <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
//                   <FaBrain />
//                 </div>
//                 <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-primary transition-colors">
//                   AI-Powered Phrasing
//                 </h3>
//                 <p className="text-base-content/65 text-sm leading-relaxed font-medium">
//                   Converts standard, dry sentence snippets into high impact professional action statements tailored explicitly to match recruiter metrics.
//                 </p>
//               </div>
//             </div>

//             {/* Feature 2 - Single Page Templates */}
//             <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
//               <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//               <div className="card-body items-start text-left p-8">
//                 <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
//                   <FaFileAlt />
//                 </div>
//                 <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-secondary transition-colors">
//                   Premium Clean Templates
//                 </h3>
//                 <p className="text-base-content/65 text-sm leading-relaxed font-medium">
//                   Standardized clean single-page formats tailored precisely after standard corporate requirements. High readability ratios guaranteed.
//                 </p>
//               </div>
//             </div>

//             {/* Feature 3 - Role Optimization */}
//             <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
//               <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
//               <div className="card-body items-start text-left p-8">
//                 <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
//                   <FaBriefcase />
//                 </div>
//                 <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-accent transition-colors">
//                   Job-Specific Architecture
//                 </h3>
//                 <p className="text-base-content/65 text-sm leading-relaxed font-medium">
//                   Keywords alignment targets specified technology domains (such as MERN Stack, AI Development, or DevOps) for passing recruiter tracking hurdles.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Premium Split Testimonials Section */}
//       <section className="py-20 md:py-28 bg-gradient-to-b from-base-100 to-base-200/40 relative">
//         <div className="container mx-auto px-4 max-w-5xl">
//           <div className="text-center mb-16 max-w-md mx-auto">
//             <h2 className="text-3xl md:text-4xl font-black tracking-tight text-base-content">
//               Validated By Top Engineers
//             </h2>
//             <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
//             {/* Testimonial 1 */}
//             <div className="card bg-base-100 border border-base-200 shadow-md p-2 hover:shadow-lg transition-all duration-300 rounded-2xl">
//               <div className="card-body p-6 md:p-8 justify-between">
//                 <div className="flex gap-1 text-warning mb-4">
//                   {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
//                 </div>
//                 <p className="text-base-content/80 italic text-sm md:text-base leading-relaxed font-medium">
//                   "This AI resume maker completely bypassed the text bullet alignment hassle. The summary generated matched exact developer roles and saved hours."
//                 </p>
//                 <div className="flex items-center mt-6 pt-5 border-t border-base-200">
//                   <div className="avatar ring-2 ring-primary/20 rounded-full shrink-0">
//                     <div className="w-12 h-12 rounded-full">
//                       <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="Harshal Katiyar" />
//                     </div>
//                   </div>
//                   <div className="ml-4">
//                     <h4 className="font-extrabold text-base-content text-sm md:text-base">John Doe</h4>
//                     <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mt-0.5">Software Engineer</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Testimonial 2 */}
//             <div className="card bg-base-100 border border-base-200 shadow-md p-2 hover:shadow-lg transition-all duration-300 rounded-2xl">
//               <div className="card-body p-6 md:p-8 justify-between">
//                 <div className="flex gap-1 text-warning mb-4">
//                   {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
//                 </div>
//                 <p className="text-base-content/80 italic text-sm md:text-base leading-relaxed font-medium">
//                   "Clean formatting framework structure! No multi-page text breaks or overlapping block bugs when saving files to PDF sheets."
//                 </p>
//                 <div className="flex items-center mt-6 pt-5 border-t border-base-200">
//                   <div className="avatar ring-2 ring-secondary/20 rounded-full shrink-0">
//                     <div className="w-12 h-12 rounded-full">
//                       <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="User Specialist" />
//                     </div>
//                   </div>
//                   <div className="ml-4">
//                     <h4 className="font-extrabold text-base-content text-sm md:text-base">Jane Smith</h4>
//                     <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mt-0.5">Marketing Specialist</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Premium Unified Modern Footer */}
//       <footer className="bg-base-200 text-base-content/80 border-t border-base-300 relative">
//         <div className="container mx-auto px-4 py-16 max-w-6xl">
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
            
//             <div className="space-y-4 sm:col-span-2 md:col-span-2">
//               <h4 className="font-black tracking-tight text-xl bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
//                 AI RESUME BUILDER
//               </h4>
//               <p className="text-sm text-base-content/60 leading-relaxed max-w-sm font-medium">
//                 Accelerating developer profiling through automated structuring frameworks. Build elite level resumes instantly.
//               </p>
//             </div>
            
//             <div className="flex flex-col gap-3">
//               <h4 className="font-bold tracking-wider text-base-content uppercase text-xs">Product Platform</h4>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Platform Features</a>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">ATS Scoring Grid</a>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">System Status</a>
//             </div>
            
//             <div className="flex flex-col gap-3">
//               <h4 className="font-bold tracking-wider text-base-content uppercase text-xs">Legal Metrics</h4>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Privacy Policy</a>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Terms of Service</a>
//               <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Security Pillars</a>
//             </div>

//           </div>
          
//           <div className="mt-16 pt-8 border-t border-base-content/5 text-center text-xs font-semibold text-base-content/40 tracking-wide">
//             &copy; {new Date().getFullYear()} AI Resume Engine. All enterprise parameters locked.
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage; 





import React from "react";
import { useNavigate } from "react-router-dom";
import { FaBrain, FaFileAlt, FaBriefcase, FaArrowRight, FaStar, FaCheckCircle, FaUserShield } from "react-icons/fa";

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStartedClick = () => {
  const token = localStorage.getItem("token");

  if (token) {
    // User already logged in
    navigate("/generate-resume");
  } else {
    // User not logged in
    navigate("/login?mode=signup");
  }
};

  return (
    <div className="bg-base-100 font-sans antialiased min-h-screen selection:bg-primary selection:text-primary-content overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="hero min-h-[95vh] bg-base-100 relative overflow-hidden px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        {/* Decorative Grid Pattern Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
        
        <div className="hero-content text-center z-10 w-full max-w-4xl mx-auto">
          <div className="flex flex-col items-center">
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] text-base-content max-w-3xl">
              Create Your Perfect Resume{" "}
              <span className="bg-gradient-to-r from-primary via-indigo-600 to-secondary bg-clip-text text-transparent drop-shadow-sm">
                With Next-Gen AI
              </span>
            </h1>
            
            <p className="py-6 text-base sm:text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto leading-relaxed font-medium">
              Build an ATS-optimized, elite professional resume in minutes. Just dump your rough project highlights or experience notes, and our system fine-tunes the absolute rest.
            </p>
            
            {/* Interactive Call to Action Panel */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
              <button 
                onClick={handleGetStartedClick}
                className="btn btn-primary btn-md sm:btn-lg px-8 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 hover:-translate-y-1 text-white font-bold flex items-center gap-2 group w-full sm:w-auto"
              >
                Get Started Free <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="#features" 
                className="btn btn-ghost btn-md sm:btn-lg px-6 rounded-2xl border border-base-300/80 bg-base-100/50 backdrop-blur-md text-base-content/80 hover:bg-base-200 w-full sm:w-auto"
              >
                Explore Features
              </a>
            </div>

            {/* Social Trust Metrics Strip */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-base-content/50">
              <span className="flex items-center gap-1.5"><FaCheckCircle className="text-success" /> ATS-Compliant Layouts</span>
              <span className="flex items-center gap-1.5"><FaUserShield className="text-info" /> Secure Data Privacy</span>
              <span className="flex items-center gap-1.5">⚡ No Complex Layout Grids Required</span>
            </div>

          </div>
        </div>
      </section>

      {/* Features Grid Layout Section */}
      <section id="features" className="py-20 md:py-28 bg-base-100 relative border-t border-base-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16 max-w-xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-base-content">
              Engineered for High-Impact Resumes
            </h2>
            <p className="text-sm md:text-base text-base-content/60 mt-3 font-medium">
              Skip the manual bullet formatting loop. Let AI instantly structures your timeline.
            </p>
            <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto mt-5 rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {/* Feature 1 - AI Generation */}
            <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="card-body items-start text-left p-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
                  <FaBrain />
                </div>
                <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-primary transition-colors">
                  AI-Powered Phrasing
                </h3>
                <p className="text-base-content/65 text-sm leading-relaxed font-medium">
                  Converts standard, dry sentence snippets into high impact professional action statements tailored explicitly to match recruiter metrics.
                </p>
              </div>
            </div>

            {/* Feature 2 - Single Page Templates */}
            <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="card-body items-start text-left p-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
                  <FaFileAlt />
                </div>
                <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-secondary transition-colors">
                  Premium Clean Templates
                </h3>
                <p className="text-base-content/65 text-sm leading-relaxed font-medium">
                  Standardized clean single-page formats tailored precisely after standard corporate requirements. High readability ratios guaranteed.
                </p>
              </div>
            </div>

            {/* Feature 3 - Role Optimization */}
            <div className="card bg-base-200/40 border border-base-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group rounded-3xl overflow-hidden relative">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="card-body items-start text-left p-8">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent text-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 shadow-inner">
                  <FaBriefcase />
                </div>
                <h3 className="card-title text-xl font-bold text-base-content mb-2 group-hover:text-accent transition-colors">
                  Job-Specific Architecture
                </h3>
                <p className="text-base-content/65 text-sm leading-relaxed font-medium">
                  Keywords alignment targets specified technology domains (such as MERN Stack, AI Development, or DevOps) for passing recruiter tracking hurdles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Split Testimonials Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-base-100 to-base-200/40 relative">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 max-w-md mx-auto">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-base-content">
              Validated By Top Engineers
            </h2>
            <div className="w-12 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Testimonial 1 */}
            <div className="card bg-base-100 border border-base-200 shadow-md p-2 hover:shadow-lg transition-all duration-300 rounded-2xl">
              <div className="card-body p-6 md:p-8 justify-between">
                <div className="flex gap-1 text-warning mb-4">
                  {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
                </div>
                <p className="text-base-content/80 italic text-sm md:text-base leading-relaxed font-medium">
                  "This AI resume maker completely bypassed the text bullet alignment hassle. The summary generated matched exact developer roles and saved hours."
                </p>
                <div className="flex items-center mt-6 pt-5 border-t border-base-200">
                  <div className="avatar ring-2 ring-primary/20 rounded-full shrink-0">
                    <div className="w-12 h-12 rounded-full">
                      <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="User portrait" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-extrabold text-base-content text-sm md:text-base">John Doe</h4>
                    <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mt-0.5">Software Engineer</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="card bg-base-100 border border-base-200 shadow-md p-2 hover:shadow-lg transition-all duration-300 rounded-2xl">
              <div className="card-body p-6 md:p-8 justify-between">
                <div className="flex gap-1 text-warning mb-4">
                  {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
                </div>
                <p className="text-base-content/80 italic text-sm md:text-base leading-relaxed font-medium">
                  "Clean formatting framework structure! No multi-page text breaks or overlapping block bugs when saving files to PDF sheets."
                </p>
                <div className="flex items-center mt-6 pt-5 border-t border-base-200">
                  <div className="avatar ring-2 ring-secondary/20 rounded-full shrink-0">
                    <div className="w-12 h-12 rounded-full">
                      <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="User Specialist" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-extrabold text-base-content text-sm md:text-base">Jane Smith</h4>
                    <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mt-0.5">Marketing Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Unified Modern Footer */}
      <footer className="bg-base-200 text-base-content/80 border-t border-base-300 relative">
        <div className="container mx-auto px-4 py-16 max-w-6xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
            
            <div className="space-y-4 sm:col-span-2 md:col-span-2">
              <h4 className="font-black tracking-tight text-xl bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
                AI RESUME BUILDER
              </h4>
              <p className="text-sm text-base-content/60 leading-relaxed max-w-sm font-medium">
                Accelerating developer profiling through automated structuring frameworks. Build elite level resumes instantly.
              </p>
            </div>
            
            <div className="flex flex-col gap-3">
              <h4 className="font-bold tracking-wider text-base-content uppercase text-xs">Product Platform</h4>
              <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Platform Features</a>
              <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">ATS Scoring Grid</a>
              <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">System Status</a>
            </div>
            
            <div className="flex flex-col gap-3">
              <h4 className="font-bold tracking-wider text-base-content uppercase text-xs">Legal Metrics</h4>
              <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Privacy Policy</a>
              <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Terms of Service</a>
              <a href="#" className="link link-hover text-sm text-base-content/65 hover:text-primary transition-colors font-medium">Security Pillars</a>
            </div>

          </div>
          
          <div className="mt-16 pt-8 border-t border-base-content/5 text-center text-xs font-semibold text-base-content/40 tracking-wide">
            &copy; {new Date().getFullYear()} AI Resume Engine. All enterprise parameters locked.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;