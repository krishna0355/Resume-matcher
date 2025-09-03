// client/src/components/ResumeBuilder.js
import React, { useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";

// Templates
import TemplateOne from "./ResumeBuilder/templates/TemplateOne";
import TemplateTwo from "./ResumeBuilder/templates/TemplateTwo";
import TemplateThree from "./ResumeBuilder/templates/TemplateThree";
import ModernTemplate from "./ResumeBuilder/templates/ModernTemplate"; 

const ResumeBuilder = () => {
  const resumeRef = useRef();

  // ✅ State
  const [formData, setFormData] = useState({
    personal: {
      name: "",
      email: "",
      phone: "",
      linkedin: "",
      github: "",
      address: "",
    },
    summary: "",
    education: [{ institution: "", degree: "", startDate: "", endDate: "", grade: "" }],
    experience: [{ company: "", position: "", startDate: "", endDate: "", description: "" }],
    skills: [],
    projects: [{ name: "", description: "", link: "" }],
    certifications: [],
  });

  const [image, setImage] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState("1");
  const [accentColor, setAccentColor] = useState("#4f46e5"); // Indigo default

  // ✅ PDF Export
  const handlePrint = useReactToPrint({
    content: () => resumeRef.current,
    documentTitle: `${formData.personal.name || "resume"}`,
  });

  // ✅ Handle field change for arrays
  const handleInputChange = (section, index, field, value) => {
    const updated = [...formData[section]];
    updated[index][field] = value;
    setFormData({ ...formData, [section]: updated });
  };

  // ✅ Handle personal info
  const handlePersonalChange = (field, value) => {
    setFormData({
      ...formData,
      personal: { ...formData.personal, [field]: value },
    });
  };

  // ✅ Skills handling
  const addSkill = (skill) => {
    if (skill && !formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
    }
  };
  const removeSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
  };

  // ✅ Add/Remove dynamic entries
  const addEntry = (section) => {
    const emptyEntry =
      section === "education"
        ? { institution: "", degree: "", startDate: "", endDate: "", grade: "" }
        : section === "experience"
        ? { company: "", position: "", startDate: "", endDate: "", description: "" }
        : { name: "", description: "", link: "" };

    setFormData({ ...formData, [section]: [...formData[section], emptyEntry] });
  };

  const removeEntry = (section, index) => {
    const updated = [...formData[section]];
    updated.splice(index, 1);
    setFormData({ ...formData, [section]: updated });
  };

  // ✅ Template mapping
  const templates = {
    "1": TemplateOne,
    "2": TemplateTwo,
    "3": TemplateThree,
    "4": ModernTemplate,
  };
  const SelectedTemplate = templates[selectedTemplate];

  return (
    <div className="flex flex-col md:flex-row min-h-screen p-6 bg-gray-100 dark:bg-gray-900 gap-6">
      {/* Input Panel */}
      <div className="md:w-1/2 w-full bg-white dark:bg-gray-800 rounded shadow p-6 overflow-y-auto max-h-screen">
        <h2 className="text-2xl font-bold mb-4">Customize Resume</h2>

        {/* Personal Info */}
        <h3 className="font-semibold text-lg mb-2">Personal Info</h3>
        {Object.keys(formData.personal).map((field) => (
          <input
            key={field}
            placeholder={field}
            value={formData.personal[field]}
            onChange={(e) => handlePersonalChange(field, e.target.value)}
            className="w-full mb-2 p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:text-white"
          />
        ))}

        {/* Upload Image */}
        <label className="block font-medium mt-2">Profile Picture</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) setImage(URL.createObjectURL(file));
          }}
          className="mb-4"
        />

        {/* Summary */}
        <h3 className="font-semibold text-lg mt-4">Summary</h3>
        <textarea
          placeholder="Write a short summary..."
          value={formData.summary}
          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
          className="w-full mb-4 p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:text-white resize-none"
        />

        {/* Education */}
        <h3 className="font-semibold text-lg">Education</h3>
        {formData.education.map((edu, i) => (
          <div key={i} className="mb-3 border p-2 rounded">
            <input placeholder="Institution" value={edu.institution} onChange={(e) => handleInputChange("education", i, "institution", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <input placeholder="Degree" value={edu.degree} onChange={(e) => handleInputChange("education", i, "degree", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <input placeholder="Start Date" value={edu.startDate} onChange={(e) => handleInputChange("education", i, "startDate", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <input placeholder="End Date" value={edu.endDate} onChange={(e) => handleInputChange("education", i, "endDate", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <input placeholder="Grade" value={edu.grade} onChange={(e) => handleInputChange("education", i, "grade", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <button onClick={() => removeEntry("education", i)} className="text-xs text-red-500">Remove</button>
          </div>
        ))}
        <button onClick={() => addEntry("education")} className="text-sm text-indigo-600 hover:underline mb-4">+ Add Education</button>

        {/* Experience */}
        <h3 className="font-semibold text-lg">Experience</h3>
        {formData.experience.map((exp, i) => (
          <div key={i} className="mb-3 border p-2 rounded">
            <input placeholder="Company" value={exp.company} onChange={(e) => handleInputChange("experience", i, "company", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <input placeholder="Position" value={exp.position} onChange={(e) => handleInputChange("experience", i, "position", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <input placeholder="Start Date" value={exp.startDate} onChange={(e) => handleInputChange("experience", i, "startDate", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <input placeholder="End Date" value={exp.endDate} onChange={(e) => handleInputChange("experience", i, "endDate", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <textarea placeholder="Description" value={exp.description} onChange={(e) => handleInputChange("experience", i, "description", e.target.value)} className="w-full mb-1 p-1 border rounded resize-none" />
            <button onClick={() => removeEntry("experience", i)} className="text-xs text-red-500">Remove</button>
          </div>
        ))}
        <button onClick={() => addEntry("experience")} className="text-sm text-indigo-600 hover:underline mb-4">+ Add Experience</button>

        {/* Projects */}
        <h3 className="font-semibold text-lg">Projects</h3>
        {formData.projects.map((proj, i) => (
          <div key={i} className="mb-3 border p-2 rounded">
            <input placeholder="Project Name" value={proj.name} onChange={(e) => handleInputChange("projects", i, "name", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <textarea placeholder="Description" value={proj.description} onChange={(e) => handleInputChange("projects", i, "description", e.target.value)} className="w-full mb-1 p-1 border rounded resize-none" />
            <input placeholder="Link" value={proj.link} onChange={(e) => handleInputChange("projects", i, "link", e.target.value)} className="w-full mb-1 p-1 border rounded" />
            <button onClick={() => removeEntry("projects", i)} className="text-xs text-red-500">Remove</button>
          </div>
        ))}
        <button onClick={() => addEntry("projects")} className="text-sm text-indigo-600 hover:underline mb-4">+ Add Project</button>

        {/* Skills */}
        <h3 className="font-semibold text-lg">Skills</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {formData.skills.map((skill, i) => (
            <span key={i} className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs flex items-center">
              {skill}
              <button onClick={() => removeSkill(skill)} className="ml-1 text-red-500">x</button>
            </span>
          ))}
        </div>
        <input
          type="text"
          placeholder="Add a skill and press Enter"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addSkill(e.target.value.trim());
              e.target.value = "";
            }
          }}
          className="w-full mb-4 p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:text-white"
        />

        {/* Certifications */}
        <h3 className="font-semibold text-lg">Certifications</h3>
        <textarea
          placeholder="Enter certifications (one per line)"
          value={formData.certifications.join("\n")}
          onChange={(e) =>
            setFormData({ ...formData, certifications: e.target.value.split("\n") })
          }
          className="w-full mb-4 p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:text-white resize-none"
        />

        {/* Template Selector */}
        <h3 className="font-semibold text-lg">Template</h3>
        <select
          value={selectedTemplate}
          onChange={(e) => setSelectedTemplate(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        >
          <option value="1">Template One</option>
          <option value="2">Template Two</option>
          <option value="3">Template Three</option>
        </select>

        {/* Accent Color */}
        <h3 className="font-semibold text-lg">Accent Color</h3>
        <input
          type="color"
          value={accentColor}
          onChange={(e) => setAccentColor(e.target.value)}
          className="w-16 h-10 border mb-4"
        />

        {/* Download PDF */}
        <button
          onClick={handlePrint}
          className="mt-6 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
        >
          Download PDF
        </button>
      </div>

      {/* Resume Preview */}
      <div
        ref={resumeRef}
        className="md:w-1/2 w-full bg-white dark:bg-gray-800 p-6 rounded shadow overflow-auto max-h-screen"
      >
        <SelectedTemplate data={formData} image={image} accentColor={accentColor} />
      </div>
    </div>
  );
};

export default ResumeBuilder;
