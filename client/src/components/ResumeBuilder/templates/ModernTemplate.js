// client/src/components/ResumeBuilder/templates/ModernTemplate.js
import React from "react";

const ModernTemplate = ({ data, image, accentColor }) => {
  const education = Array.isArray(data.education) ? data.education : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];
  const skills = Array.isArray(data.skills) ? data.skills : [];

  return (
    <div className="p-8 text-[14px] font-sans text-gray-900 w-full max-w-[800px] mx-auto">
      {/* Header */}
      <div className="text-center border-b border-gray-300 pb-4">
        {image && (
          <img
            src={image}
            alt="Profile"
            className="w-24 h-24 rounded-full mx-auto mb-2 object-cover"
          />
        )}
        <h1
          className="text-2xl font-bold uppercase"
          style={{ color: accentColor }}
        >
          {data.personal?.name}
        </h1>
        <p className="text-sm">
          {data.personal?.email} • {data.personal?.phone} •{" "}
          {data.personal?.address}
        </p>
        <p className="text-sm" style={{ color: accentColor }}>
          {data.personal?.linkedin && (
            <a href={data.personal.linkedin} className="hover:underline" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          {data.personal?.github && (
            <> |{" "}
              <a href={data.personal.github} className="hover:underline" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </>
          )}
        </p>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mt-6">
          <h2
            className="font-bold uppercase text-center mb-2"
            style={{ color: accentColor }}
          >
            Summary
          </h2>
          <p className="text-sm whitespace-pre-line break-words leading-relaxed text-left">
            {data.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mt-6">
          <h2
            className="font-bold uppercase text-center mb-2"
            style={{ color: accentColor }}
          >
            Experience
          </h2>
          {experience.map((exp, i) => (
            <div key={i} className="mb-3 text-left">
              <p className="font-semibold">
                {exp.position} {exp.company && `– ${exp.company}`}
              </p>
              <p className="text-xs text-gray-600">
                {exp.startDate} – {exp.endDate}
              </p>
              <p className="text-sm whitespace-pre-line break-words">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mt-6">
          <h2
            className="font-bold uppercase text-center mb-2"
            style={{ color: accentColor }}
          >
            Education
          </h2>
          {education.map((edu, i) => (
            <div key={i} className="mb-2 text-left">
              <p className="font-semibold">{edu.degree}</p>
              <p className="text-xs">{edu.institution}</p>
              <p className="text-xs text-gray-600">
                {edu.startDate} – {edu.endDate}
              </p>
              {edu.grade && <p className="text-xs">Grade: {edu.grade}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mt-6">
          <h2
            className="font-bold uppercase text-center mb-2"
            style={{ color: accentColor }}
          >
            Projects
          </h2>
          {projects.map((proj, i) => (
            <div key={i} className="mb-3 text-left">
              <p className="font-semibold">{proj.name}</p>
              <p className="text-sm whitespace-pre-line break-words">{proj.description}</p>
              {proj.link && (
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs hover:underline"
                  style={{ color: accentColor }}
                >
                  {proj.link}
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mt-6">
          <h2
            className="font-bold uppercase text-center mb-2"
            style={{ color: accentColor }}
          >
            Skills
          </h2>
          <ul className="flex flex-wrap gap-2 justify-start">
            {skills.map((skill, i) => (
              <li
                key={i}
                className="px-2 py-1 bg-gray-200 rounded text-xs"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mt-6">
          <h2
            className="font-bold uppercase text-center mb-2"
            style={{ color: accentColor }}
          >
            Certifications
          </h2>
          <ul className="list-disc list-inside text-sm text-left">
            {certifications.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ModernTemplate;
