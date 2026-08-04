



import React, { useState } from "react";
import toast from "react-hot-toast";
import { FaBrain, FaTrash, FaPaperPlane, FaPlusCircle, FaDownload } from "react-icons/fa";
import { generateResume } from "../services/resumeService";
import { BiBook } from "react-icons/bi";
import { useForm, useFieldArray } from "react-hook-form";
import Resume from "../components/Resume";

const GenerateResume = () => {
  const [data, setData] = useState({
    personalInformation: { fullName: "", email: "", phoneNumber: "", location: "", linkedin: "", gitHub: "", portfolio: "" },
    summary: "",
    skillsGroup: { languages: "", frameworks: "", databases: "", tools: "", coreSubjects: "" },
    experience: [], education: [], certifications: [], projects: [], languages: [], interests: [],
  });

  const { register, handleSubmit, control, reset } = useForm({ defaultValues: data });

  const [showFormUI, setShowFormUI] = useState(false);
  const [showResumeUI, setShowResumeUI] = useState(false);
  const [showPromptInput, setShowPromptInput] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const experienceFields = useFieldArray({ control, name: "experience" });
  const educationFields = useFieldArray({ control, name: "education" });
  const certificationsFields = useFieldArray({ control, name: "certifications" });
  const projectsFields = useFieldArray({ control, name: "projects" });
  const languagesFields = useFieldArray({ control, name: "languages" });
  const interestsFields = useFieldArray({ control, name: "interests" });

  const onSubmit = (formData) => {
    setData({ ...formData });
    setShowFormUI(false);
    setShowPromptInput(false);
    setShowResumeUI(true);
  };

  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      const responseData = await generateResume(description);
      console.log("Full Response:", responseData);
      console.log("Response Data:", responseData.data);
      const aiData = responseData.data || {};
      
      const standardSkills = {
        languages: aiData.skillsGroup?.languages || "",
        frameworks: aiData.skillsGroup?.frameworks || "",
        databases: aiData.skillsGroup?.databases || "",
        tools: aiData.skillsGroup?.tools || "",
        coreSubjects: aiData.skillsGroup?.coreSubjects || ""
      };
      
      const parsedData = { ...aiData, skillsGroup: standardSkills };
      reset(parsedData);

      toast.success("Resume Generated Successfully!");
      setShowFormUI(true);
      setShowPromptInput(false);
      setShowResumeUI(false);
    } catch (error) {
      console.log(error);
      toast.error("Error Generating Resume!");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => setDescription("");

  const handleDownloadPDF = async () => {
    const element = document.getElementById("resume-pdf-content");
    if (!element) {
      toast.error("Resume content not found!");
      return;
    }

    try {
      setDownloading(true);
      
      // Dynamic import to prevent SSR/hydration crashes
      const html2pdfModule = await import("html2pdf.js");
      const html2pdf = html2pdfModule.default || html2pdfModule;

      const filename = `${data.personalInformation.fullName?.replace(/\s+/g, "_") || "Resume"}.pdf`;

      // const opt = {
      //   margin: 0,
      //   filename: filename,
      //   image: { type: "jpeg", quality: 0.98 },
      //   html2canvas: {
      //     scale: 2,
      //     useCORS: true,
      //     logging: false,
      //     letterRendering: true,
      //     backgroundColor: "#ffffff",
      //     onclone: (clonedDoc) => {
      //       // DaisyUI oklch fallback system variables override
      //       const root = clonedDoc.documentElement;
      //       if (root) {
      //         root.style.setProperty("--bc", "0 0% 0%");
      //         root.style.setProperty("--b1", "0 0% 100%");
      //       }
      //       // Strict single-page container rules
      //       const clonedEl = clonedDoc.getElementById("resume-pdf-content");
      //       if (clonedEl) {
      //         clonedEl.style.width = "210mm";
      //         clonedEl.style.height = "297mm";
      //         clonedEl.style.maxHeight = "297mm";
      //         clonedEl.style.overflow = "hidden";
      //         clonedEl.style.padding = "15mm 12mm";
      //         clonedEl.style.boxSizing = "border-box";
      //       }
      //     }
      //   },
      //   jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      //   pagebreak: { mode: ["avoid-all"] }
      // };
const opt = {
        margin: [5, 5, 5, 5],
        filename: filename,
        image: { type: "jpeg", quality: 1 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: "#ffffff",
          letterRendering: true,
          onclone: (clonedDoc) => {
            // DaisyUI oklch fallback
            const root = clonedDoc.documentElement;
            root.style.setProperty("--bc", "0 0% 0%");
            root.style.setProperty("--b1", "0 0% 100%");

            const clonedEl = clonedDoc.getElementById("resume-pdf-content");
            if (clonedEl) {
              clonedEl.style.width = "210mm";
              clonedEl.style.minHeight = "297mm";
              clonedEl.style.padding = "12mm";
              clonedEl.style.background = "#fff";
              clonedEl.style.boxSizing = "border-box";

              // Safety: hide any remaining SVG icons that html2canvas can't render properly
              const svgs = clonedEl.querySelectorAll("svg");
              svgs.forEach((svg) => {
                svg.style.display = "none";
              });
            }
          },
        },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: {
          mode: ["css", "legacy"],
          avoid: ["img", "table", "pre", "blockquote"],
        },
      };
      await html2pdf().from(element).set(opt).save();
      toast.success("PDF Downloaded successfully!");
    } catch (err) {
      console.error("PDF generation error:", err);
      toast.error("Failed to download PDF.");
    } finally {
      setDownloading(false);
    }
  };

  const renderInput = (name, label, type = "text", placeholder = "") => (
    <div className="form-control w-full mb-4">
      <label className="label">
        <span className="label-text text-base-content font-medium">{label}</span>
      </label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        className="input input-bordered rounded-xl w-full bg-base-100 text-base-content"
      />
    </div>
  );

  const renderFieldArray = (fields, label, name, keys, customLabels = {}, customPlaceholders = {}) => (
    <div className="form-control w-full mb-4">
      <h3 className="text-xl font-semibold mb-2">{label}</h3>
      {fields.fields.map((field, index) => (
        <div key={field.id} className="p-4 rounded-lg mb-4 bg-base-100 border border-base-300">
          {keys.map((key) => (
            <div key={key}>
              {renderInput(`${name}.${index}.${key}`, customLabels[key] || key, "text", customPlaceholders[key] || "")}
            </div>
          ))}
          <button type="button" onClick={() => fields.remove(index)} className="btn btn-error btn-sm mt-2">
            <FaTrash className="w-5 h-5 text-base-content" /> Remove {label}
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => fields.append(keys.reduce((acc, key) => ({ ...acc, [key]: "" }), {}))}
        className="btn btn-secondary btn-sm mt-2 flex items-center"
      >
        <FaPlusCircle className="w-5 h-5 mr-1 text-base-content" /> Add {label}
      </button>
    </div>
  );

  function showFormFunction() {
    return (
      <div className="w-full p-10">
        <h1 className="text-4xl font-bold mb-6 flex items-center justify-center gap-2">
          <BiBook className="text-accent" /> Resume Form
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6 bg-base-200 rounded-lg text-base-content">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {renderInput("personalInformation.fullName", "Full Name")}
            {renderInput("personalInformation.email", "Email", "email")}
            {renderInput("personalInformation.phoneNumber", "Phone Number", "tel")}
            {renderInput("personalInformation.location", "Location")}
            {renderInput("personalInformation.linkedin", "LinkedIn URL", "url")}
            {renderInput("personalInformation.gitHub", "GitHub URL", "url")}
            {renderInput("personalInformation.portfolio", "Portfolio URL", "url")}
          </div>

          <h3 className="text-xl font-semibold">Summary</h3>
          <textarea {...register("summary")} className="textarea textarea-bordered w-full bg-base-100 text-base-content" rows={4}></textarea>

          <div className="bg-base-100 p-6 rounded-xl border border-base-300 space-y-2">
            <h3 className="text-xl font-semibold mb-4 text-primary">Technical Skills & Core Subjects</h3>
            {renderInput("skillsGroup.languages", "Programming Languages", "text", "e.g., C++, Java, Python")}
            {renderInput("skillsGroup.frameworks", "Frameworks", "text", "e.g., React.js, Tailwind CSS")}
            {renderInput("skillsGroup.databases", "Databases", "text", "e.g., MongoDB, MySQL")}
            {renderInput("skillsGroup.tools", "Tools", "text", "e.g., Git, GitHub, Docker")}
            {renderInput("skillsGroup.coreSubjects", "Core Subjects", "text", "e.g., DBMS, OS, Data Structures")}
          </div>

          {renderFieldArray(experienceFields, "Experience", "experience", ["jobTitle", "company", "location", "duration", "responsibility"])}
          {renderFieldArray(educationFields, "Education", "education", ["degree", "university", "location", "graduationYear", "cgpaOrPercentage"], {
            degree: "Degree / Standard", university: "University / School Name", location: "Location", graduationYear: "Passing Year", cgpaOrPercentage: "CGPA / Percentage"
          })}
          {renderFieldArray(certificationsFields, "Certifications", "certifications", ["title", "issuingOrganization", "year"])}
          {renderFieldArray(projectsFields, "Projects", "projects", ["title", "description", "technologiesUsed", "githubLink"])}

          <div className="flex gap-3 mt-16 p-4 rounded-xl">
            <div className="flex-1">{renderFieldArray(languagesFields, "Languages", "languages", ["name"])}</div>
            <div className="flex-1">{renderFieldArray(interestsFields, "Interests", "interests", ["name"])}</div>
          </div>

          <button type="submit" className="btn btn-primary w-full">Submit & Preview Resume</button>
        </form>
      </div>
    );
  }

  function ShowInputField() {
    return (
      <div className="bg-base-200 shadow-lg rounded-lg p-10 max-w-2xl w-full text-center">
        <h1 className="text-4xl font-bold mb-6 flex items-center justify-center gap-2">
          <FaBrain className="text-accent" /> AI Resume Description Input
        </h1>
        <textarea
          disabled={loading}
          className="textarea textarea-bordered w-full h-48 mb-6 resize-none"
          placeholder="Type your description here..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <div className="flex justify-center gap-4">
          <button disabled={loading} onClick={handleGenerate} className="btn btn-primary flex items-center gap-2">
            {loading && <span className="loading loading-spinner"></span>}
            <FaPaperPlane /> Generate Resume
          </button>
          <button onClick={handleClear} className="btn btn-secondary flex items-center gap-2"><FaTrash /> Clear</button>
        </div>
      </div>
    );
  }

  function showResume() {
    return (
      <div className="flex flex-col items-center w-full bg-slate-100 py-10 min-h-screen">
        {/* Strictly bounded shadow outer viewport matching metric size */}
        <div className="bg-white shadow-2xl my-4 mx-auto" style={{ width: "210mm", height: "297mm", overflow: "hidden" }}>
          <div 
            id="resume-pdf-content"
            className="bg-white text-black text-left block"
            
             style={{
    width: "210mm",
    minHeight: "297mm",
    padding: "15mm 12mm",
    boxSizing: "border-box",
    background: "#fff"
            }}
          >
            <Resume data={data} />
          </div>
        </div>

        <div className="flex mt-5 justify-center gap-4">
          <button onClick={() => { setShowPromptInput(true); setShowFormUI(false); setShowResumeUI(false); }} className="btn btn-accent px-6">Generate Another</button>
          <button onClick={() => { setShowPromptInput(false); setShowFormUI(true); setShowResumeUI(false); }} className="btn btn-success px-6 text-white">Edit</button>
          <button disabled={downloading} onClick={handleDownloadPDF} className="btn btn-primary px-6 flex items-center gap-2 text-white">
            {downloading ? <span className="loading loading-spinner loading-sm"></span> : <FaDownload />} Download PDF
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 p-4 flex flex-col gap-3 items-center justify-center font-sans w-full">
      {showFormUI && showFormFunction()}
      {showPromptInput && ShowInputField()}
      {showResumeUI && showResume()}
    </div>
  );
};

export default GenerateResume;