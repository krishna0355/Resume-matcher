// client/src/components/ResumeBuilder/templates/TemplateThree.js
import React from "react";

const TemplateThree = ({ data, image, accentColor }) => {
  const education = Array.isArray(data.education) ? data.education : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];

  return (
    <div className="w-full font-sans text-gray-800 text-sm p-6 bg-white max-w-[800px] mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center border-b-2 pb-4 mb-6">
        {image && <img src={image} alt="Profile" className="w-24 h-24 rounded-full object-cover mb-2" />}
        <h1 className="text-3xl font-bold uppercase" style={{ color: accentColor }}>
          {data.personal?.name || "Your Name"}
        </h1>
        {data.summary && (
          <p className="text-gray-600 text-sm mb-2 text-center whitespace-pre-line break-words">
            {data.summary}
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-700">
          {data.personal?.email && <span>{data.personal.email}</span>}
          {data.personal?.phone && <span>{data.personal.phone}</span>}
          {data.personal?.address && <span>{data.personal.address}</span>}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="space-y-4 md:col-span-1">
          {data.skills && data.skills.length > 0 && (
            <section>
              <h3 className="font-semibold border-b pb-1 mb-2 text-center" style={{ color: accentColor }}>
                Skills
              </h3>
              <ul className="list-disc list-inside space-y-1 text-left">
                {data.skills.map((skill, idx) => <li key={idx}>{skill}</li>)}
              </ul>
            </section>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-4 md:col-span-2">
          {education.length > 0 && (
            <section>
              <h3 className="font-semibold border-b pb-1 mb-2 text-center" style={{ color: accentColor }}>
                Education
              </h3>
              {education.map((edu, i) => (
                <div key={i} className="mb-2 text-left">
                  <p className="font-semibold">{edu.degree}</p>
                  <p className="text-xs">{edu.institution}</p>
                  <p className="text-xs text-gray-600">{edu.startDate} – {edu.endDate}</p>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section>
              <h3 className="font-semibold border-b pb-1 mb-2 text-center" style={{ color: accentColor }}>
                Projects
              </h3>
              {projects.map((proj, i) => (
                <div key={i} className="mb-2 text-left">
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

          {experience.length > 0 && (
            <section>
              <h3 className="font-semibold border-b pb-1 mb-2 text-center" style={{ color: accentColor }}>
                Experience
              </h3>
              {experience.map((exp, i) => (
                <div key={i} className="mb-2 text-left">
                  <p className="font-semibold">{exp.position} {exp.company && `@ ${exp.company}`}</p>
                  <p className="text-xs text-gray-600">{exp.startDate} – {exp.endDate}</p>
                  <p className="text-sm whitespace-pre-line break-words">{exp.description}</p>
                </div>
              ))}
            </section>
          )}

          {certifications.length > 0 && (
            <section>
              <h3 className="font-semibold border-b pb-1 mb-2 text-center" style={{ color: accentColor }}>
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

export default TemplateThree;
