// client/src/components/ResumeBuilder/templates/TemplateTwo.js
import React from "react";

const TemplateTwo = ({ data, image, accentColor }) => {
  const education = Array.isArray(data.education) ? data.education : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];

  return (
    <div className="p-6 font-sans text-gray-800 w-full bg-white leading-relaxed max-w-[800px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: accentColor }}>
            {data.personal?.name}
          </h1>
          <p className="text-sm text-gray-600">
            {data.personal?.email} | {data.personal?.phone}
          </p>
        </div>
        {image && (
          <img src={image} alt="Profile" className="w-20 h-20 rounded-full object-cover border" />
        )}
      </div>

      {/* Two Column Layout */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="md:col-span-2 space-y-6">
          {data.summary && (
            <section>
              <h3 className="font-semibold text-sm uppercase text-center mb-2" style={{ color: accentColor }}>
                Summary
              </h3>
              <p className="whitespace-pre-line break-words">{data.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h3 className="font-semibold text-sm uppercase text-center mb-2" style={{ color: accentColor }}>
                Experience
              </h3>
              {experience.map((exp, i) => (
                <div key={i} className="mb-3 text-left">
                  <p className="font-semibold">{exp.position} {exp.company && `@ ${exp.company}`}</p>
                  <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                  <p className="text-sm whitespace-pre-line break-words">{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h3 className="font-semibold text-sm uppercase text-center mb-2" style={{ color: accentColor }}>
                Projects
              </h3>
              {projects.map((proj, i) => (
                <div key={i} className="mb-3 text-left">
                  <p className="font-semibold">{proj.name}</p>
                  <p className="text-sm whitespace-pre-line break-words">{proj.description}</p>
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs hover:underline" style={{ color: accentColor }}>
                      {proj.link}
                    </a>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {education.length > 0 && (
            <section>
              <h3 className="font-semibold text-sm uppercase text-center mb-2" style={{ color: accentColor }}>
                Education
              </h3>
              {education.map((edu, i) => (
                <div key={i} className="mb-2 text-left">
                  <p className="font-semibold">{edu.degree}</p>
                  <p className="text-xs">{edu.institution}</p>
                  <p className="text-xs text-gray-600">{edu.startDate} – {edu.endDate}</p>
                  {edu.grade && <p className="text-xs">Grade: {edu.grade}</p>}
                </div>
              ))}
            </section>
          )}

          {data.skills && data.skills.length > 0 && (
            <section>
              <h3 className="font-semibold text-sm uppercase text-center mb-2" style={{ color: accentColor }}>
                Skills
              </h3>
              <ul className="list-disc list-inside text-sm text-left">
                {data.skills.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </section>
          )}

          {certifications.length > 0 && (
            <section>
              <h3 className="font-semibold text-sm uppercase text-center mb-2" style={{ color: accentColor }}>
                Certifications
              </h3>
              <ul className="list-disc list-inside text-sm text-left">
                {certifications.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default TemplateTwo;
