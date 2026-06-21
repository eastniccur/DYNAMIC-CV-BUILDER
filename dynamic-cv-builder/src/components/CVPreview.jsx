import React, { forwardRef } from "react";

const CVPreview = forwardRef(({ data }, ref) => {
  const { personalInfo, experience, education, skills, customSections } = data;

  const hasPersonalInfo =
    personalInfo.fullName ||
    personalInfo.professionalTitle ||
    personalInfo.email ||
    personalInfo.phone ||
    personalInfo.location ||
    personalInfo.website;

  return (
    <div
      ref={ref}
      className="bg-white text-black min-h-[1056px] w-[816px] mx-auto shadow-xl print:shadow-none print:w-full print:min-h-0 relative shrink-0 break-words [word-break:break-word]"
      // 816px x 1056px roughly matches 8.5 x 11 inch at 96 DPI
      style={{ padding: "48px 56px", overflowWrap: "anywhere" }}
    >
      {/* HEADER */}
      {hasPersonalInfo && (
        <header className="mb-8 border-b-2 border-gray-900 pb-6">
          <div className="flex flex-col items-start md:flex-row md:justify-between md:items-end gap-4 w-full">
            <div className="min-w-0 flex-1 pr-4">
              {personalInfo.fullName && (
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 leading-tight">
                  {personalInfo.fullName}
                </h1>
              )}
              {personalInfo.professionalTitle && (
                <h2 className="text-xl text-gray-600 font-medium tracking-wide mt-1">
                  {personalInfo.professionalTitle}
                </h2>
              )}
            </div>

            <div className="text-sm text-gray-600 flex flex-col md:text-right space-y-0.5 shrink-0 max-w-full min-w-0">
              {personalInfo.email && <span className="truncate">{personalInfo.email}</span>}
              {personalInfo.phone && <span className="truncate">{personalInfo.phone}</span>}
              {personalInfo.location && <span className="truncate">{personalInfo.location}</span>}
              {personalInfo.website && (
                <a href={personalInfo.website} className="text-blue-600 hover:underline truncate">
                  {personalInfo.website.replace(/^https?:\/\//, "")}
                </a>
              )}
            </div>
          </div>
        </header>
      )}

      {/* SUMMARY */}
      {personalInfo.summary && (
        <section className="mb-8">
          <p className="text-gray-800 leading-relaxed text-sm">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* EXPERIENCE */}
      {experience.length > 0 && (
        <section className="mb-8 break-inside-avoid-page">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 pb-1 border-b border-gray-200">
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id} className="break-inside-avoid-page">
                <div className="flex justify-between items-baseline mb-1">
                  <div className="min-w-0 pr-4">
                    <h4 className="text-base font-semibold text-gray-900">
                      {exp.role} {exp.company && <span className="font-normal text-gray-600">at {exp.company}</span>}
                    </h4>
                  </div>
                  <span className="text-xs text-gray-500 font-medium shrink-0">
                    {exp.startDate} {exp.startDate && (exp.endDate || exp.current) ? "—" : ""} {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                {exp.description && (
                  <div className="text-sm text-gray-700 leading-relaxed space-y-1 mt-2 whitespace-pre-wrap pl-1">
                    {exp.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* EDUCATION */}
      {education.length > 0 && (
        <section className="mb-8 break-inside-avoid-page">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 pb-1 border-b border-gray-200">
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline break-inside-avoid-page">
                <div className="min-w-0 pr-4">
                  <h4 className="text-base font-semibold text-gray-900">{edu.degree}</h4>
                  {edu.institution && <div className="text-sm text-gray-600 mt-0.5">{edu.institution}</div>}
                </div>
                {edu.gradYear && (
                  <span className="text-xs text-gray-500 font-medium shrink-0">
                    {edu.gradYear}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SKILLS */}
      {skills.length > 0 && (
        <section className="mb-8 break-inside-avoid-page">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 pb-1 border-b border-gray-200">
            Skills
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {skills.map((skill) => (
              <span key={skill.id} className="text-sm text-gray-800 font-medium">
                {skill.text}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* CUSTOM SECTIONS */}
      {customSections.map((section) => {
        if (!section.sectionTitle && section.items.length === 0) return null;
        
        return (
          <section key={section.id} className="mb-8 break-inside-avoid-page">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 mb-4 pb-1 border-b border-gray-200">
              {section.sectionTitle || "Custom Section"}
            </h3>
            {section.items.length > 0 && (
              <ul className="list-disc list-outside ml-4 space-y-1.5 text-sm text-gray-700 marker:text-gray-400">
                {section.items.map((item) => (
                  <li key={item.id} className="pl-1">
                    {item.text}
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
});

CVPreview.displayName = "CVPreview";

export default CVPreview;
