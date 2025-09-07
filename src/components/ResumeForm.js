import React, { useState } from 'react';
// Icons are used in individual form components
import PersonalInfoForm from './forms/PersonalInfoForm';
import EducationForm from './forms/EducationForm';
import ExperienceForm from './forms/ExperienceForm';
import SkillsForm from './forms/SkillsForm';
import ProjectsForm from './forms/ProjectsForm';
import CertificationsForm from './forms/CertificationsForm';
import LanguagesForm from './forms/LanguagesForm';

const ResumeForm = ({ resumeData, onChange }) => {
  const [activeSection, setActiveSection] = useState('personal');
  const [editingIndex, setEditingIndex] = useState(null);

  const sections = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'certifications', label: 'Certifications', icon: '🏆' },
    { id: 'languages', label: 'Languages', icon: '🌍' }
  ];

  const handleSectionChange = (sectionId, data) => {
    onChange(sectionId, data);
  };

  const handleAddItem = (sectionId) => {
    const currentItems = resumeData[sectionId] || [];
    const newItem = getDefaultItem(sectionId);
    onChange(sectionId, [...currentItems, newItem]);
    setEditingIndex(currentItems.length);
  };

  const handleEditItem = (sectionId, index, updatedItem) => {
    const currentItems = [...(resumeData[sectionId] || [])];
    currentItems[index] = updatedItem;
    onChange(sectionId, currentItems);
    setEditingIndex(null);
  };

  const handleDeleteItem = (sectionId, index) => {
    const currentItems = [...(resumeData[sectionId] || [])];
    currentItems.splice(index, 1);
    onChange(sectionId, currentItems);
  };

  const getDefaultItem = (sectionId) => {
    switch (sectionId) {
      case 'education':
        return {
          institution: '',
          degree: '',
          field: '',
          startDate: '',
          endDate: '',
          gpa: '',
          description: ''
        };
      case 'experience':
        return {
          company: '',
          position: '',
          location: '',
          startDate: '',
          endDate: '',
          current: false,
          description: '',
          achievements: []
        };
      case 'skills':
        return {
          name: '',
          level: 'Intermediate',
          category: 'Technical'
        };
      case 'projects':
        return {
          name: '',
          description: '',
          technologies: [],
          link: '',
          startDate: '',
          endDate: ''
        };
      case 'certifications':
        return {
          name: '',
          issuer: '',
          date: '',
          link: ''
        };
      case 'languages':
        return {
          name: '',
          proficiency: 'Conversational'
        };
      default:
        return {};
    }
  };

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <PersonalInfoForm
            data={resumeData?.personalInfo || {}}
            onChange={(data) => handleSectionChange('personalInfo', data)}
          />
        );
      case 'education':
        return (
          <EducationForm
            data={resumeData?.education || []}
            onAdd={() => handleAddItem('education')}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            editingIndex={editingIndex}
            setEditingIndex={setEditingIndex}
          />
        );
      case 'experience':
        return (
          <ExperienceForm
            data={resumeData?.experience || []}
            onAdd={() => handleAddItem('experience')}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            editingIndex={editingIndex}
            setEditingIndex={setEditingIndex}
          />
        );
      case 'skills':
        return (
          <SkillsForm
            data={resumeData?.skills || []}
            onAdd={() => handleAddItem('skills')}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            editingIndex={editingIndex}
            setEditingIndex={setEditingIndex}
          />
        );
      case 'projects':
        return (
          <ProjectsForm
            data={resumeData?.projects || []}
            onAdd={() => handleAddItem('projects')}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            editingIndex={editingIndex}
            setEditingIndex={setEditingIndex}
          />
        );
      case 'certifications':
        return (
          <CertificationsForm
            data={resumeData?.certifications || []}
            onAdd={() => handleAddItem('certifications')}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            editingIndex={editingIndex}
            setEditingIndex={setEditingIndex}
          />
        );
      case 'languages':
        return (
          <LanguagesForm
            data={resumeData?.languages || []}
            onAdd={() => handleAddItem('languages')}
            onEdit={handleEditItem}
            onDelete={handleDeleteItem}
            editingIndex={editingIndex}
            setEditingIndex={setEditingIndex}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Section Navigation */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-wrap gap-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeSection === section.id
                  ? 'bg-primary-100 text-primary-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <span className="mr-2">{section.icon}</span>
              {section.label}
            </button>
          ))}
        </div>
      </div>

      {/* Section Content */}
      <div className="form-section">
        {renderSectionContent()}
      </div>
    </div>
  );
};

export default ResumeForm;
