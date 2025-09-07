import React from "react";

const ResumePreview = ({ resumeData }) => {
  // Extract data from resumeData prop
  const {
    personalInfo,
    education,
    experience,
    skills,
    projects,
    certifications,
    languages,
  } = resumeData || {};

  // ---------------- Render Helpers ----------------

  const renderPersonalInfo = () => {
    if (!personalInfo) return null;
    const fullName = `${personalInfo.firstName || ''} ${personalInfo.lastName || ''}`.trim();
    return (
      <div className="mb-6 border-b border-gray-300 pb-2">
        <h1 className="text-2xl font-bold text-gray-900">
          {fullName || 'Your Name'}
        </h1>
        <p className="text-sm text-gray-700">
          {personalInfo.email && personalInfo.phone 
            ? `${personalInfo.email} | ${personalInfo.phone}`
            : personalInfo.email || personalInfo.phone || 'Email | Phone'
          }
        </p>
        {personalInfo.summary && (
          <p className="text-sm text-gray-600 mt-2">{personalInfo.summary}</p>
        )}
      </div>
    );
  };

  const renderEducation = () => {
    if (!education || education.length === 0) return null;
    return (
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
          Education
        </h2>
        {education.filter(Boolean).map((edu, i) => (
          <div key={i}>
            <h3 className="font-medium">{edu.institution || 'Institution'}</h3>
            <p className="text-sm text-gray-700">
              {(edu.degree || 'Degree')} in {(edu.field || 'Field')}
            </p>
          </div>
        ))}
      </div>
    );
  };

  const renderExperience = () => {
    if (!experience || experience.length === 0) return null;
    return (
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
          Experience
        </h2>
        {experience.map((exp, i) => (
          <div key={i}>
            <h3 className="font-medium">{exp.position}</h3>
            <p className="text-sm text-gray-700">{exp.company}</p>
          </div>
        ))}
      </div>
    );
  };

  const renderSkills = () => {
    if (!skills || skills.length === 0) return null;
    return (
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
          Skills
        </h2>
        <ul className="list-disc list-inside text-sm text-gray-700">
          {skills.map((skill, i) => (
            <li key={i}>
              {typeof skill === 'string' ? skill : skill.name}
              {typeof skill === 'object' && skill.level && (
                <span className="text-gray-500 ml-2">({skill.level})</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const renderProjects = () => {
    if (!projects || projects.length === 0) return null;
    return (
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
          Projects
        </h2>
        {projects.map((proj, i) => (
          <div key={i} className="mb-4">
            <h3 className="font-medium">{proj.name || proj.title}</h3>
            <p className="text-sm text-gray-700">{proj.description}</p>
            {proj.technologies && proj.technologies.length > 0 && (
              <p className="text-xs text-gray-500 mt-1">
                Technologies: {proj.technologies.join(', ')}
              </p>
            )}
            {proj.link && (
              <a 
                href={proj.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline"
              >
                View Project
              </a>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderCertifications = () => {
    if (!certifications || certifications.length === 0) return null;
    return (
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
          Certifications
        </h2>
        {certifications.map((cert, i) => (
          <div key={i}>
            <h3 className="font-medium">{cert.name}</h3>
            <p className="text-sm text-gray-700">{cert.issuer}</p>
          </div>
        ))}
      </div>
    );
  };

  const renderLanguages = () => {
    if (!languages || languages.length === 0) return null;
    return (
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
          Languages
        </h2>
        <ul className="list-disc list-inside text-sm text-gray-700">
          {languages.map((lang, i) => (
            <li key={i}>
              {typeof lang === 'string' ? lang : lang.name}
              {typeof lang === 'object' && lang.proficiency && (
                <span className="text-gray-500 ml-2">({lang.proficiency})</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  // ---------------- Main Return ----------------
  return (
    <div className="p-6 bg-white shadow-md rounded-md">
      {renderPersonalInfo()}
      {renderEducation()}
      {renderExperience()}
      {renderSkills()}
      {renderProjects()}
      {renderCertifications()}
      {renderLanguages()}
    </div>
  );
};

export default ResumePreview;
