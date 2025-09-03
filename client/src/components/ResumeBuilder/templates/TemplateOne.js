// client/src/components/ResumeBuilder/templates/TemplateOne.js
import React from "react";

const TemplateOne = ({ data, image, accentColor }) => {
  const education = Array.isArray(data.education) ? data.education : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];

  return (
    <div className="font-sans p-6 text-sm text-gray-900 w-full max-w-[800px] mx-auto">
      {/* Header */}
      <div className="border-b pb-4 mb-6 flex items-center justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-3xl font-bold" style={{ color: accentColor }}>
            {data.personal?.name}
          </h1>
          <div className="text-sm text-gray-600 mt-1 space-x-4">
            {data.personal?.email && <span>📧 {data.personal.email}</span>}
            {data.personal?.phone && <span>📞 {data.personal.phone}</span>}
          </div>
        </div>
        {image && (
          <div className="w-24 h-24 rounded-full overflow-hidden border-2" style={{ borderColor: accentColor }}>
            <img src={image} alt="Profile" className="object-cover w-full h-full" />
          </div>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <section className="mb-6">
          <h3 className="font-semibold mb-2 text-sm uppercase text-center" style={{ color: accentColor }}>
            Summary
          </h3>
          <p className="text-sm whitespace-pre-line break-words leading-relaxed text-left">
            {data.summary}
          </p>
        </section>
      )}

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="md:w-1/3 space-y-6">
          {data.skills && data.skills.length > 0 && (
            <section>
              <h3 className="font-semibold mb-2 text-sm uppercase text-center" style={{ color: accentColor }}>
                Skills
              </h3>
              <ul className="list-disc list-inside text-sm space-y-1 text-left">
                {data.skills.map((skill, i) => <li key={i}>{skill}</li>)}
              </ul>
            </section>
          )}

          {certifications.length > 0 && (
            <section>
              <h3 className="font-semibold mb-2 text-sm uppercase text-center" style={{ color: accentColor }}>
                Certifications
              </h3>
              <ul className="list-disc list-inside text-sm space-y-1 text-left">
                {certifications.map((cert, i) => <li key={i}>{cert}</li>)}
              </ul>
            </section>
          )}
        </div>

        {/* Main content */}
        <div className="md:w-2/3 space-y-6">
          {education.length > 0 && (
            <section>
              <h3 className="font-semibold mb-2 text-sm uppercase text-center" style={{ color: accentColor }}>
                Education
              </h3>
              {education.map((edu, i) => (
                <div key={i} className="mb-3 text-left">
                  <p className="font-semibold text-sm">
                    {edu.degree} {edu.institution && `@ ${edu.institution}`}
                  </p>
                  <p className="text-xs text-gray-600">{edu.startDate} – {edu.endDate}</p>
                  {edu.grade && <p className="text-xs">Grade: {edu.grade}</p>}
                </div>
              ))}
            </section>
          )}

          {experience.length > 0 && (
            <section>
              <h3 className="font-semibold mb-2 text-sm uppercase text-center" style={{ color: accentColor }}>
                Experience
              </h3>
              {experience.map((exp, i) => (
                <div key={i} className="mb-3 text-left">
                  <p className="font-semibold text-sm">
                    {exp.position} {exp.company && `@ ${exp.company}`}
                  </p>
                  <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                  <p className="text-sm whitespace-pre-line break-words">{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h3 className="font-semibold mb-2 text-sm uppercase text-center" style={{ color: accentColor }}>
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
      </div>
    </div>
  );
};

export default TemplateOne;
