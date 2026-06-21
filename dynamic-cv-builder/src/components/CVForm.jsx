import React from "react";
import { Plus, Trash2 } from "lucide-react";

export default function CVForm({ data, onChange }) {
  const updatePersonalInfo = (e) => {
    const { name, value } = e.target;
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [name]: value },
    });
  };

  const addExperience = () => {
    onChange({
      ...data,
      experience: [
        ...data.experience,
        {
          id: crypto.randomUUID(),
          company: "",
          role: "",
          startDate: "",
          endDate: "",
          current: false,
          description: "",
        },
      ],
    });
  };

  const updateExperience = (id, field, value) => {
    onChange({
      ...data,
      experience: data.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    });
  };

  const removeExperience = (id) => {
    onChange({
      ...data,
      experience: data.experience.filter((exp) => exp.id !== id),
    });
  };

  const addEducation = () => {
    onChange({
      ...data,
      education: [
        ...data.education,
        { id: crypto.randomUUID(), institution: "", degree: "", gradYear: "" },
      ],
    });
  };

  const updateEducation = (id, field, value) => {
    onChange({
      ...data,
      education: data.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    });
  };

  const removeEducation = (id) => {
    onChange({
      ...data,
      education: data.education.filter((edu) => edu.id !== id),
    });
  };

  const addSkill = () => {
    onChange({
      ...data,
      skills: [...data.skills, { id: crypto.randomUUID(), text: "" }],
    });
  };

  const updateSkill = (id, text) => {
    onChange({
      ...data,
      skills: data.skills.map((skill) =>
        skill.id === id ? { ...skill, text } : skill
      ),
    });
  };

  const removeSkill = (id) => {
    onChange({
      ...data,
      skills: data.skills.filter((skill) => skill.id !== id),
    });
  };

  const addCustomSection = () => {
    onChange({
      ...data,
      customSections: [
        ...data.customSections,
        { id: crypto.randomUUID(), sectionTitle: "", items: [] },
      ],
    });
  };

  const updateCustomSectionTitle = (id, sectionTitle) => {
    onChange({
      ...data,
      customSections: data.customSections.map((section) =>
        section.id === id ? { ...section, sectionTitle } : section
      ),
    });
  };

  const removeCustomSection = (id) => {
    onChange({
      ...data,
      customSections: data.customSections.filter((section) => section.id !== id),
    });
  };

  const addCustomSectionItem = (sectionId) => {
    onChange({
      ...data,
      customSections: data.customSections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: [...section.items, { id: crypto.randomUUID(), text: "" }],
            }
          : section
      ),
    });
  };

  const updateCustomSectionItem = (
    sectionId,
    itemId,
    text
  ) => {
    onChange({
      ...data,
      customSections: data.customSections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.map((item) =>
                item.id === itemId ? { ...item, text } : item
              ),
            }
          : section
      ),
    });
  };

  const removeCustomSectionItem = (sectionId, itemId) => {
    onChange({
      ...data,
      customSections: data.customSections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              items: section.items.filter((item) => item.id !== itemId),
            }
          : section
      ),
    });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Personal Information */}
      <section className="bg-white p-6 rounded-xl border border-gray-200/60 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 tracking-tight">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={data.personalInfo.fullName}
              onChange={updatePersonalInfo}
              placeholder="e.g. Jane Doe"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Professional Title</label>
            <input
              type="text"
              name="professionalTitle"
              value={data.personalInfo.professionalTitle}
              onChange={updatePersonalInfo}
              placeholder="e.g. Senior Software Engineer"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Email Address</label>
            <input
              type="email"
              name="email"
              value={data.personalInfo.email}
              onChange={updatePersonalInfo}
              placeholder="e.g. jane@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={data.personalInfo.phone}
              onChange={updatePersonalInfo}
              placeholder="e.g. (555) 123-4567"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Location</label>
            <input
              type="text"
              name="location"
              value={data.personalInfo.location}
              onChange={updatePersonalInfo}
              placeholder="e.g. San Francisco, CA"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Website / Link</label>
            <input
              type="url"
              name="website"
              value={data.personalInfo.website}
              onChange={updatePersonalInfo}
              placeholder="e.g. linkedin.com/in/janedoe"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            />
          </div>
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Professional Summary</label>
            <textarea
              name="summary"
              value={data.personalInfo.summary}
              onChange={updatePersonalInfo}
              rows={4}
              placeholder="Briefly describe your professional background and goals..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all resize-y"
            />
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="bg-white p-6 rounded-xl border border-gray-200/60 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Experience</h2>
        {data.experience.map((exp, index) => (
          <div key={exp.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50/50 space-y-4 relative group">
            <button
              onClick={() => removeExperience(exp.id)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
              title="Remove Experience"
            >
              <Trash2 size={18} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-6">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Role</label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => updateExperience(exp.id, "role", e.target.value)}
                  placeholder="e.g. Lead Engineer"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Company</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                  placeholder="e.g. Tech Corp"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Start Date</label>
                <input
                  type="text"
                  value={exp.startDate}
                  onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                  placeholder="e.g. Mar 2021"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wider flex items-center justify-between">
                  <span>End Date</span>
                  <label className="flex items-center space-x-2 cursor-pointer normal-case text-gray-500 hover:text-gray-900 transition-colors">
                    <input
                      type="checkbox"
                      checked={exp.current}
                      onChange={(e) => updateExperience(exp.id, "current", e.target.checked)}
                      className="rounded border-gray-300 text-black focus:ring-black"
                    />
                    <span className="text-xs">Current</span>
                  </label>
                </label>
                <input
                  type="text"
                  value={exp.current ? "Present" : exp.endDate}
                  disabled={exp.current}
                  onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                  placeholder="e.g. Jan 2023"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>
              <div className="col-span-1 md:col-span-2 space-y-1">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Description</label>
                <textarea
                  value={exp.description}
                  onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                  rows={3}
                  placeholder="Describe your achievements (bullet points recommended)..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all resize-y"
                />
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={addExperience}
          className="flex items-center justify-center w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-900 transition-colors font-medium text-sm"
        >
          <Plus size={16} className="mr-2" /> Add Experience
        </button>
      </section>

      {/* Education */}
      <section className="bg-white p-6 rounded-xl border border-gray-200/60 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Education</h2>
        {data.education.map((edu) => (
          <div key={edu.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50/50 space-y-4 relative">
            <button
              onClick={() => removeEducation(edu.id)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
              title="Remove Education"
            >
              <Trash2 size={18} />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mr-6">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Institution</label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                  placeholder="e.g. University of Science"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Degree</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                  placeholder="e.g. B.S. Computer Science"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Graduation Year</label>
                <input
                  type="text"
                  value={edu.gradYear}
                  onChange={(e) => updateEducation(edu.id, "gradYear", e.target.value)}
                  placeholder="e.g. 2018"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                />
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={addEducation}
          className="flex items-center justify-center w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-900 transition-colors font-medium text-sm"
        >
          <Plus size={16} className="mr-2" /> Add Education
        </button>
      </section>

      {/* Skills */}
      <section className="bg-white p-6 rounded-xl border border-gray-200/60 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {data.skills.map((skill) => (
            <div key={skill.id} className="flex items-center space-x-2">
              <input
                type="text"
                value={skill.text}
                onChange={(e) => updateSkill(skill.id, e.target.value)}
                placeholder="e.g. React"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
              />
              <button
                onClick={() => removeSkill(skill.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            onClick={addSkill}
            className="flex items-center justify-center h-[42px] border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-900 transition-colors font-medium text-sm"
          >
            <Plus size={16} className="mr-1" /> Add Skill
          </button>
        </div>
      </section>

      {/* Custom Sections */}
      <section className="space-y-6">
        {data.customSections.map((section) => (
          <div key={section.id} className="bg-white p-6 rounded-xl border border-gray-200/60 shadow-sm space-y-4 relative">
            <button
              onClick={() => removeCustomSection(section.id)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
              title="Remove Section"
            >
              <Trash2 size={18} />
            </button>
            
            <div className="space-y-1 mr-8">
              <label className="text-xs font-medium text-gray-600 uppercase tracking-wider">Custom Section Title</label>
              <input
                type="text"
                value={section.sectionTitle}
                onChange={(e) => updateCustomSectionTitle(section.id, e.target.value)}
                placeholder="e.g. Certifications, Languages, Awards"
                className="w-full px-3 py-2 border-b-2 border-gray-200 px-0 focus:border-black font-semibold text-gray-900 placeholder-gray-400 outline-none transition-all"
                style={{ borderRadius: 0, borderTop: "none", borderLeft: "none", borderRight: "none"}}
              />
            </div>
            
            <div className="space-y-3 pt-2">
              {section.items.map((item) => (
                <div key={item.id} className="flex items-start space-x-2">
                  <div className="flex-1 space-y-1">
                    <input
                      type="text"
                      value={item.text}
                      onChange={(e) => updateCustomSectionItem(section.id, item.id, e.target.value)}
                      placeholder="e.g. AWS Certified Solutions Architect"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                    />
                  </div>
                  <button
                    onClick={() => removeCustomSectionItem(section.id, item.id)}
                    className="p-2 mt-0.5 text-gray-400 hover:text-red-500 transition-colors rounded-lg hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              <button
                onClick={() => addCustomSectionItem(section.id)}
                className="flex items-center text-sm font-medium text-gray-600 hover:text-black transition-colors"
              >
                <Plus size={14} className="mr-1" /> Add Item
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={addCustomSection}
          className="flex items-center justify-center w-full py-4 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50/50 text-gray-600 hover:border-gray-400 hover:bg-gray-50 hover:text-gray-900 transition-colors font-medium"
        >
          <Plus size={18} className="mr-2" /> Add Custom Section
        </button>
      </section>
    </div>
  );
}
