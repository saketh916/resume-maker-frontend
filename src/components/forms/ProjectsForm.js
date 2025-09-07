import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit3, FiTrash2, FiSave, FiX } from 'react-icons/fi';

const ProjectsForm = ({ data, onAdd, onEdit, onDelete, editingIndex, setEditingIndex }) => {
  const safeData = Array.isArray(data) ? data : [];
  const [editingItem, setEditingItem] = useState(null);

  // Initialize editing item when editingIndex is set
  useEffect(() => {
    if (editingIndex !== null && editingItem == null) {
      const source = (Array.isArray(safeData) ? safeData[editingIndex] : null) || {
        name: '',
        description: '',
        technologies: [],
        link: '',
        startDate: '',
        endDate: ''
      };
      setEditingItem({ ...source });
    }
  }, [editingIndex, safeData, editingItem]);

  const handleEdit = (index) => {
    const item = safeData[index] || {};
    setEditingItem({ ...item });
    setEditingIndex(index);
  };

  const handleSave = () => {
    if (editingItem) {
      onEdit('projects', editingIndex, editingItem);
      setEditingItem(null);
    }
  };

  const handleCancel = () => {
    setEditingItem(null);
    setEditingIndex(null);
  };

  const handleChange = (field, value) => {
    setEditingItem(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTechnologyChange = (index, value) => {
    const technologies = [...((editingItem && editingItem.technologies) || [])];
    technologies[index] = value;
    handleChange('technologies', technologies);
  };

  const addTechnology = () => {
    const base = editingItem || { technologies: [] };
    const technologies = [...((base && base.technologies) || []), ''];
    if (!editingItem) setEditingItem({ ...base });
    handleChange('technologies', technologies);
  };

  const removeTechnology = (index) => {
    const technologies = ((editingItem && editingItem.technologies) || []).filter((_, i) => i !== index);
    handleChange('technologies', technologies);
  };

  const renderProjectItem = (item, index) => {
    if (!item || typeof item !== 'object') return null;
    const isEditing = editingIndex === index;
    const defaultItem = {
      name: '',
      description: '',
      technologies: [],
      link: '',
      startDate: '',
      endDate: ''
    };
    const currentEditing = isEditing ? (editingItem || defaultItem) : null;

    if (isEditing) {
      return (
        <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Name *
              </label>
              <input
                type="text"
                value={currentEditing.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
                className="input"
                placeholder="Project name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Link
              </label>
              <input
                type="url"
                value={currentEditing.link || ''}
                onChange={(e) => handleChange('link', e.target.value)}
                className="input"
                placeholder="https://github.com/..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={currentEditing.startDate || ''}
                onChange={(e) => handleChange('startDate', e.target.value)}
                className="input"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={currentEditing.endDate || ''}
                onChange={(e) => handleChange('endDate', e.target.value)}
                className="input"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              value={currentEditing.description || ''}
              onChange={(e) => handleChange('description', e.target.value)}
              className="input resize-none"
              rows={3}
              placeholder="Describe the project, your role, and key features..."
              required
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Technologies Used
            </label>
            <div className="space-y-2">
              {currentEditing.technologies?.map((tech, idx) => (
                <div key={idx} className="flex space-x-2">
                  <input
                    type="text"
                    value={tech}
                    onChange={(e) => handleTechnologyChange(idx, e.target.value)}
                    className="input flex-1"
                    placeholder="e.g., React, Node.js"
                  />
                  <button
                    onClick={() => removeTechnology(idx)}
                    className="text-red-600 hover:text-red-700 p-2"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addTechnology}
                className="text-primary-600 hover:text-primary-700 text-sm flex items-center space-x-1"
              >
                <FiPlus className="w-3 h-3" />
                <span>Add Technology</span>
              </button>
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-4">
            <button
              onClick={handleCancel}
              className="btn-outline flex items-center space-x-1"
            >
              <FiX className="w-4 h-4" />
              <span>Cancel</span>
            </button>
            <button
              onClick={handleSave}
              className="btn-primary flex items-center space-x-1"
            >
              <FiSave className="w-4 h-4" />
              <span>Save</span>
            </button>
          </div>
        </div>
      );
    }

    return (
      <div key={index} className="border border-gray-200 rounded-lg p-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">{item?.name || 'Project'}</h4>
            {item?.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:underline text-sm"
              >
                View Project
              </a>
            )}
            <p className="text-sm text-gray-500 mt-1">
              {item?.startDate && new Date(item.startDate).toLocaleDateString()} - 
              {item?.endDate ? new Date(item.endDate).toLocaleDateString() : 'Present'}
            </p>
            <p className="text-sm text-gray-700 mt-2">{item?.description}</p>
            {item?.technologies && item.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {item.technologies.map((tech, idx) => (
                  <span key={idx} className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex space-x-2 ml-4">
            <button
              onClick={() => handleEdit(index)}
              className="text-primary-600 hover:text-primary-700 p-1"
              title="Edit"
            >
              <FiEdit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete('projects', index)}
              className="text-red-600 hover:text-red-700 p-1"
              title="Delete"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Projects</h3>
          <p className="text-sm text-gray-600">Add your personal and professional projects</p>
        </div>
        <button
          onClick={() => onAdd('projects')}
          className="btn-primary flex items-center space-x-2"
        >
          <FiPlus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {safeData.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No projects yet. Click "Add Project" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {safeData.map((item, index) => renderProjectItem(item, index))}
        </div>
      )}
    </div>
  );
};

export default ProjectsForm;

