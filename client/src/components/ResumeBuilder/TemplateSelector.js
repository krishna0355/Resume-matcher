// client/src/components/ResumeBuilder/TemplateSelector.js
import React from "react";
import { useNavigate } from "react-router-dom";

// Import template preview images
import template1 from "../../assets/img/templates/template-1.png";
import template2 from "../../assets/img/templates/template-2.png";
import template3 from "../../assets/img/templates/template-3.png";
// ✅ add a placeholder or real screenshot

const templates = [
  { id: "1", name: "Template One", img: template1 },
  { id: "2", name: "Template Two", img: template2 },
  { id: "3", name: "Template Three", img: template3 },
  { id: "4", name: "Modern Template", img:   "https://via.placeholder.com/400x300?text=Modern+Template"  }, // ✅ added
];

const TemplateSelector = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] py-12 px-6 transition-colors duration-300">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800 dark:text-white">
        Select a Resume Template
      </h2>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {templates.map((tpl) => (
          <div
            key={tpl.id}
            className="bg-white dark:bg-[#1e293b] shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={tpl.img}
              alt={tpl.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-5 flex flex-col items-center">
              <h3 className="text-lg font-semibold mb-3 text-gray-700 dark:text-gray-100 text-center">
                {tpl.name}
              </h3>
              <button
                onClick={() => navigate(`/resume-builder?template=${tpl.id}`)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded text-sm"
              >
                Use this Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
