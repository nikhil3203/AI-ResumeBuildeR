import React from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// PDF-SAFE PROFESSIONAL RESUME TEMPLATE
// ─────────────────────────────────────────────────────────────────────────────
// Matches the reference: black & white, serif body, dash bullets, pipe-separated
// contact bar, bold section headers with full-width underline.
// ALL styles are inline — guaranteed html2canvas → PDF fidelity.
// NO Tailwind, NO SVG icons, NO external CSS.
// ═══════════════════════════════════════════════════════════════════════════════

const Resume = ({ data }) => {
  if (!data) return <p style={{ textAlign: "center", color: "#94a3b8" }}>No data available</p>;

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

  // ─── Design Tokens ─────────────────────────────────
  const BLACK = "#000000";
  const DARK = "#1a1a1a";
  const MEDIUM = "#333333";
  const MUTED = "#555555";
  const SERIF = "'Georgia', 'Times New Roman', 'Times', serif";
  const SANS = "'Arial', 'Helvetica Neue', 'Helvetica', sans-serif";

  // ─── Section Header ────────────────────────────────
  const sectionHeader = {
    fontSize: "15px",
    fontWeight: "bold",
    fontFamily: SANS,
    textTransform: "uppercase",
    letterSpacing: "0.8px",
    color: BLACK,
    borderBottom: "1.5px solid " + BLACK,
    paddingBottom: "2px",
    marginBottom: "4px",
    marginTop: "10px",
  };

  // ─── Dash Bullet Item ──────────────────────────────
  const dashItem = {
    fontSize: "13px",
    fontWeight: "500",
    fontFamily: SERIF,
    color: DARK,
    lineHeight: "1.45",
    marginBottom: "2px",
    textAlign: "justify",
    paddingLeft: "14px",
    position: "relative",
  };

  const dashMark = {
    position: "absolute",
    left: "0",
    top: "0",
  };

  // ─── Flex Row: left ←→ right ───────────────────────
  const rowBetween = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
  };

  // ─── Contact Bar Builder ───────────────────────────
  const contactParts = [];
  if (personalInformation.phoneNumber) {
    contactParts.push({ icon: "✆", text: personalInformation.phoneNumber });
  }
  if (personalInformation.email) {
    contactParts.push({ icon: "✉", text: personalInformation.email, href: `mailto:${personalInformation.email}` });
  }
  if (personalInformation.linkedin) {
    contactParts.push({ icon: "⊞", text: "Linkedin", href: personalInformation.linkedin });
  }
  if (personalInformation.gitHub) {
    contactParts.push({ icon: "◉", text: "Github", href: personalInformation.gitHub });
  }
  if (personalInformation.portfolio) {
    contactParts.push({ icon: "◈", text: "Portfolio", href: personalInformation.portfolio });
  }

  // ─── Skills Entries Builder ────────────────────────
  const skillEntries = [];
  if (skillsGroup.languages) skillEntries.push({ label: "Languages", value: skillsGroup.languages });
  if (skillsGroup.frameworks) skillEntries.push({ label: "Frameworks/Libraries", value: skillsGroup.frameworks });
  if (skillsGroup.databases) skillEntries.push({ label: "Databases", value: skillsGroup.databases });
  if (skillsGroup.tools) skillEntries.push({ label: "Tools", value: skillsGroup.tools });
  if (skillsGroup.coreSubjects) skillEntries.push({ label: "Core Subjects", value: skillsGroup.coreSubjects });

  // ─── Helper: render dash-bullet list from newline-separated text ───
  const renderDashBullets = (text) => {
    if (!text) return null;
    const lines = text.split("\n").filter((l) => l.trim());
    return lines.map((line, i) => (
      <div key={i} style={dashItem}>
        <span style={dashMark}>–</span>
        {line.replace(/^[•*\-–—\s]+/, "")}
      </div>
    ));
  };

  return (
    <div
      style={{
        width: "100%",
        fontFamily: SERIF,
        color: DARK,
        backgroundColor: "#ffffff",
        fontSize: "13px",
        fontWeight: "500",
        lineHeight: "1.4",
      }}
    >
      {/* ═══════════════ HEADER ═══════════════ */}
      <div style={{ textAlign: "center", marginBottom: "3px" }}>
        {/* Name */}
        <h1
          style={{
            fontSize: "30px",
            fontWeight: "bold",
            fontFamily: SERIF,
            letterSpacing: "2px",
            color: BLACK,
            margin: "0 0 3px 0",
          }}
        >
          {personalInformation.fullName || "YOUR NAME"}
        </h1>

        {/* Contact Bar — pipe separated, single line */}
        {contactParts.length > 0 && (
          <div
            style={{
              fontSize: "11px",
              fontFamily: SANS,
              color: MEDIUM,
              lineHeight: "1.8",
            }}
          >
            {contactParts.map((item, idx) => (
              <span key={idx} style={{ display: "inline", verticalAlign: "middle" }}>
                {/* Icon */}
                <span
                  style={{
                    display: "inline-block",
                    verticalAlign: "middle",
                    fontSize: "12px",
                    marginRight: "3px",
                    color: MUTED,
                  }}
                >
                  {item.icon}
                </span>
                {/* Text / Link */}
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: MEDIUM,
                      textDecoration: "none",
                      verticalAlign: "middle",
                    }}
                  >
                    {item.text}
                  </a>
                ) : (
                  <span style={{ verticalAlign: "middle" }}>{item.text}</span>
                )}
                {/* Pipe separator */}
                {idx < contactParts.length - 1 && (
                  <span style={{ margin: "0 8px", color: "#999999", verticalAlign: "middle" }}>|</span>
                )}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ═══════════════ SUMMARY ═══════════════ */}
      {summary && (
        <div>
          <div style={sectionHeader}>Summary</div>
          <p
            style={{
              fontSize: "13px",
              fontWeight: "500",
              fontFamily: SERIF,
              color: DARK,
              lineHeight: "1.45",
              margin: "0",
              textAlign: "justify",
            }}
          >
            {summary}
          </p>
        </div>
      )}

      {/* ═══════════════ TECHNICAL SKILLS ═══════════════ */}
      {skillEntries.length > 0 && (
        <div>
          <div style={sectionHeader}>Technical Skills</div>
          {skillEntries.map((entry, idx) => (
            <div
              key={idx}
              style={{
                fontSize: "13px",
                fontWeight: "500",
                fontFamily: SERIF,
                color: DARK,
                lineHeight: "1.5",
                marginBottom: "1px",
              }}
            >
              <span style={{ fontWeight: "bold", fontFamily: SANS, color: BLACK }}>
                {entry.label}:
              </span>{" "}
              {entry.value}
            </div>
          ))}
        </div>
      )}

      {/* ═══════════════ WORK EXPERIENCE ═══════════════ */}
      {experience && experience.length > 0 && (
        <div>
          <div style={sectionHeader}>Work Experience</div>
          {experience.map((exp, index) => (
            <div key={index} style={{ marginBottom: "7px" }}>
              {/* Company, Location | Duration */}
              <div style={rowBetween}>
                <div
                  style={{
                    fontFamily: SANS,
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: BLACK,
                  }}
                >
                  {exp.company || "Company"}{exp.location ? `, ${exp.location}` : ""}
                </div>
                <div
                  style={{
                    fontFamily: SERIF,
                    fontSize: "13px",
                    fontWeight: "500",
                    fontStyle: "italic",
                    color: MUTED,
                    whiteSpace: "nowrap",
                    marginLeft: "12px",
                  }}
                >
                  {exp.duration || "Timeline"}
                </div>
              </div>
              {/* Job Title */}
              <div
                style={{
                  fontFamily: SERIF,
                  fontSize: "13px",
                  fontWeight: "600",
                  fontStyle: "italic",
                  color: DARK,
                  marginTop: "1px",
                }}
              >
                {exp.jobTitle || "Role"}
              </div>
              {/* Responsibilities — dash bullets */}
              {exp.responsibility && renderDashBullets(exp.responsibility)}
            </div>
          ))}
        </div>
      )}

      {/* ═══════════════ PROJECTS ═══════════════ */}
      {projects && projects.length > 0 && (
        <div>
          <div style={sectionHeader}>Projects</div>
          {projects.map((proj, index) => (
            <div key={index} style={{ marginBottom: "7px" }}>
              {/* Title + Tech Stack | View Project */}
              <div style={rowBetween}>
                <div style={{ fontFamily: SANS, fontSize: "13px", color: BLACK }}>
                  <span style={{ fontWeight: "bold" }}>
                    {proj.title || "Project Name"}
                  </span>
                  {proj.githubLink && (
                    <a
                      href={proj.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: BLACK,
                        textDecoration: "none",
                        marginLeft: "3px",
                        fontSize: "11px",
                      }}
                    >
                      ↗
                    </a>
                  )}
                  {proj.technologiesUsed && (
                    <span
                      style={{
                        fontWeight: "normal",
                        fontFamily: SERIF,
                        fontSize: "13px",
                        fontWeight: "500",
                        fontStyle: "italic",
                        color: MEDIUM,
                        marginLeft: "6px",
                      }}
                    >
                      {proj.technologiesUsed}
                    </span>
                  )}
                </div>
                {proj.githubLink && (
                  <a
                    href={proj.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      fontFamily: SANS,
                      fontSize: "11px",
                      color: MEDIUM,
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      marginLeft: "12px",
                    }}
                  >
                    View Project
                  </a>
                )}
              </div>
              {/* Description — dash bullets */}
              {proj.description && renderDashBullets(proj.description)}
            </div>
          ))}
        </div>
      )}

      {/* ═══════════════ EDUCATION ═══════════════ */}
      {education && education.length > 0 && (
        <div>
          <div style={sectionHeader}>Education</div>
          {education.map((edu, index) => (
            <div key={index} style={{ marginBottom: "5px" }}>
              {/* University | Location */}
              <div style={rowBetween}>
                <div
                  style={{
                    fontFamily: SANS,
                    fontSize: "13px",
                    fontWeight: "bold",
                    color: BLACK,
                  }}
                >
                  {edu.university || "Institution Name"}
                </div>
                {edu.location && (
                  <div
                    style={{
                      fontFamily: SERIF,
                      fontSize: "13px",
                      fontWeight: "500",
                      color: MEDIUM,
                      whiteSpace: "nowrap",
                      marginLeft: "12px",
                    }}
                  >
                    {edu.location}
                  </div>
                )}
              </div>
              {/* Degree + CGPA | Year */}
              <div style={{ ...rowBetween, marginTop: "1px" }}>
                <div
                  style={{
                    fontFamily: SERIF,
                    fontSize: "13px",
                    fontWeight: "600",
                    fontStyle: "italic",
                    color: DARK,
                  }}
                >
                  {edu.degree || "Degree"}
                  {edu.cgpaOrPercentage ? ` (${edu.cgpaOrPercentage})` : ""}
                </div>
                <div
                  style={{
                    fontFamily: SERIF,
                    fontSize: "13px",
                    fontWeight: "500",
                    fontStyle: "italic",
                    color: MUTED,
                    whiteSpace: "nowrap",
                    marginLeft: "12px",
                  }}
                >
                  {edu.graduationYear || "Year"}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ═══════════════ CERTIFICATIONS ═══════════════ */}
      {certifications && certifications.length > 0 && (
        <div>
          <div style={sectionHeader}>Certifications</div>
          {certifications.map((cert, index) => (
            <div key={index} style={dashItem}>
              <span style={dashMark}>–</span>
              <span style={{ fontWeight: "bold", color: BLACK }}>{cert.title}</span>
              {cert.issuingOrganization && (
                <span style={{ color: MEDIUM }}> – {cert.issuingOrganization}</span>
              )}
              {cert.year && (
                <span style={{ color: MUTED }}> ({cert.year})</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ═══════════════ LANGUAGES & INTERESTS ═══════════════ */}
      {((languages && languages.length > 0) || (interests && interests.length > 0)) && (
        <div>
          <div style={sectionHeader}>Additional</div>
          {languages && languages.length > 0 && (
            <div style={dashItem}>
              <span style={dashMark}>–</span>
              <span style={{ fontWeight: "bold", fontFamily: SANS, color: BLACK }}>Languages: </span>
              {languages.map((l) => l.name).join(", ")}
            </div>
          )}
          {interests && interests.length > 0 && (
            <div style={dashItem}>
              <span style={dashMark}>–</span>
              <span style={{ fontWeight: "bold", fontFamily: SANS, color: BLACK }}>Interests: </span>
              {interests.map((i) => i.name).join(", ")}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Resume;
