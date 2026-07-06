import React from "react";
import { FaLinkedin, FaGithub, FaGlobe, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Resume = ({ data }) => {
  if (!data) return <p className="text-center text-slate-500">No data available</p>;

  const {
    personalInformation = {},
    summary = "",
    skillsGroup = {},
    experience = [],
    education = [],
    certifications = [],
    projects = [],
    languages = [],
    interests = [],
  } = data;

  return (
    <div className="w-full text-slate-900 bg-white font-serif selection:bg-slate-200">
      {/* 1. PERSONAL INFORMATION (HEADER) */}
      <div className="text-center border-b pb-3 mb-4 border-slate-300">
        <h1 className="text-3xl font-extrabold font-sans tracking-tight text-slate-900 uppercase">
          {personalInformation.fullName || "YOUR NAME"}
        </h1>
        
        <div className="flex flex-wrap justify-center items-center gap-4 mt-2 text-xs font-sans text-slate-700">
          {personalInformation.phoneNumber && (
            <span className="flex items-center gap-1">
              <FaPhone className="text-slate-500 text-[10px]" /> {personalInformation.phoneNumber}
            </span>
          )}
          {personalInformation.email && (
            <span className="flex items-center gap-1">
              <FaEnvelope className="text-slate-500 text-[10px]" /> 
              <a href={`mailto:${personalInformation.email}`} className="hover:underline font-medium">{personalInformation.email}</a>
            </span>
          )}
          {personalInformation.location && (
            <span className="flex items-center gap-1">
              <FaMapMarkerAlt className="text-slate-500 text-[10px]" /> {personalInformation.location}
            </span>
          )}
        </div>

        {/* CLICKABLE ICONS */}
        <div className="flex justify-center items-center gap-5 mt-2 text-xl text-slate-800">
          {personalInformation.linkedin && (
            <a href={personalInformation.linkedin} target="_blank" rel="noreferrer" title="LinkedIn Profile" className="hover:text-blue-700 transition-colors">
              <FaLinkedin />
            </a>
          )}
          {personalInformation.gitHub && (
            <a href={personalInformation.gitHub} target="_blank" rel="noreferrer" title="GitHub Profile" className="hover:text-slate-900 transition-colors">
              <FaGithub />
            </a>
          )}
          {personalInformation.portfolio && (
            <a href={personalInformation.portfolio} target="_blank" rel="noreferrer" title="Portfolio" className="hover:text-emerald-700 transition-colors">
              <FaGlobe />
            </a>
          )}
        </div>
      </div>

      {/* 2. PROFESSIONAL SUMMARY */}
      {summary && (
        <div className="mb-4">
          <h2 className="text-sm font-bold font-sans tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 uppercase mb-1.5">
            Professional Summary
          </h2>
          <p className="text-[13px] leading-relaxed text-slate-800 text-justify">
            {summary}
          </p>
        </div>
      )}

      {/* 3. TECHNICAL SKILLS */}
      {skillsGroup && Object.values(skillsGroup).some(val => val) && (
        <div className="mb-4">
          <h2 className="text-sm font-bold font-sans tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 uppercase mb-1.5">
            Technical Skills
          </h2>
          <div className="text-[13px] leading-relaxed text-slate-800 space-y-0.5">
            {skillsGroup.languages && (
              <div className="flex">
                <span className="font-bold font-sans min-w-[160px] text-slate-900">Languages:</span>
                <span className="flex-1">{skillsGroup.languages}</span>
              </div>
            )}
            {skillsGroup.frameworks && (
              <div className="flex">
                <span className="font-bold font-sans min-w-[160px] text-slate-900">Frameworks:</span>
                <span className="flex-1">{skillsGroup.frameworks}</span>
              </div>
            )}
            {skillsGroup.databases && (
              <div className="flex">
                <span className="font-bold font-sans min-w-[160px] text-slate-900">Databases:</span>
                <span className="flex-1">{skillsGroup.databases}</span>
              </div>
            )}
            {skillsGroup.tools && (
              <div className="flex">
                <span className="font-bold font-sans min-w-[160px] text-slate-900">Tools:</span>
                <span className="flex-1">{skillsGroup.tools}</span>
              </div>
            )}
            {skillsGroup.coreSubjects && (
              <div className="flex">
                <span className="font-bold font-sans min-w-[160px] text-slate-900">Core Subjects:</span>
                <span className="flex-1">{skillsGroup.coreSubjects}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. WORK EXPERIENCE */}
      {experience && experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold font-sans tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 uppercase mb-1.5">
            Work Experience
          </h2>
          <div className="space-y-3">
            {experience.map((exp, index) => (
              <div key={index} className="text-[13px]">
                <div className="flex justify-between font-sans font-bold text-slate-900">
                  <div>
                    {exp.jobTitle || "Role"} 
                    {exp.company && <span className="font-normal text-slate-700"> — {exp.company}</span>}
                  </div>
                  <div className="font-normal text-slate-600 text-xs">{exp.duration || "Timeline"}</div>
                </div>
                {exp.location && (
                  <div className="text-xs text-slate-500 italic font-sans mb-1">{exp.location}</div>
                )}
                {exp.responsibility && (
                  <ul className="list-disc list-outside pl-4 space-y-0.5 text-slate-800">
                    {exp.responsibility.split("\n").map((bullet, i) => (
                      bullet.trim() && <li key={i} className="text-justify">{bullet.replace(/^[•*\s]+/, "")}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. PROJECTS */}
      {projects && projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold font-sans tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 uppercase mb-1.5">
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj, index) => (
              <div key={index} className="text-[13px]">
                <div className="flex justify-between font-sans font-bold text-slate-900">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{proj.title || "Project Name"}</span>
                    {proj.technologiesUsed && (
                      <span className="font-normal text-xs text-slate-600 italic font-serif">
                        ({proj.technologiesUsed})
                      </span>
                    )}
                  </div>
                  {proj.githubLink && (
                    <a href={proj.githubLink} target="_blank" rel="noreferrer" className="text-xs font-normal text-blue-700 hover:underline">
                      View Project
                    </a>
                  )}
                </div>
                {proj.description && (
                  <ul className="list-disc list-outside pl-4 mt-0.5 space-y-0.5 text-slate-800">
                    {proj.description.split("\n").map((bullet, i) => (
                      bullet.trim() && <li key={i} className="text-justify">{bullet.replace(/^[•*\s]+/, "")}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. EDUCATION SECTION */}
      {education && education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold font-sans tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 uppercase mb-1.5">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu, index) => (
              <div key={index} className="text-[13px] leading-tight">
                {/* First Line: Degree (Left) & Graduation Year (Right) */}
                <div className="flex justify-between items-center font-sans font-bold text-slate-900">
                  <div className="text-[13.5px] font-extrabold uppercase tracking-tight">{edu.degree || "Degree Name"}</div>
                  <div className="text-xs font-normal text-slate-600">{edu.graduationYear || "Year"}</div>
                </div>
                
                {/* Second Line: University/School + Location (Left) & CGPA/Percentage (Right) */}
                <div className="flex justify-between items-start font-serif text-slate-800 mt-0.5">
                  <div className="text-xs text-slate-700">
                    {edu.university || "Institution Name"}{edu.location ? `, ${edu.location}` : ""}
                  </div>
                  <div className="text-xs font-bold font-sans text-slate-900 text-right">
                    {edu.cgpaOrPercentage || "Result"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. CERTIFICATIONS */}
      {((certifications && certifications.length > 0) || (languages && languages.length > 0) || (interests && interests.length > 0)) && (
        <div className="mb-4">
          <h2 className="text-sm font-bold font-sans tracking-wider text-slate-900 border-b border-slate-800 pb-0.5 uppercase mb-1.5">
            Certifications
          </h2>
          <ul className="list-disc list-outside pl-4 text-[13px] text-slate-800 space-y-0.5">
            {certifications.map((cert, index) => (
              <li key={index}>
                <span className="font-bold text-slate-900">{cert.title}</span>
                {cert.issuingOrganization && <span> — {cert.issuingOrganization}</span>}
                {cert.year && <span className="text-slate-500 text-xs font-sans"> ({cert.year})</span>}
              </li>
            ))}
            {languages && languages.length > 0 && (
              <li>
                <span className="font-bold text-slate-900 font-sans">Languages: </span>
                {languages.map((l) => l.name).join(", ")}
              </li>
            )}
            {interests && interests.length > 0 && (
              <li>
                <span className="font-bold text-slate-900 font-sans">Interests: </span>
                {interests.map((i) => i.name).join(", ")}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Resume;


