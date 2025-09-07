import React, { useState } from 'react';
import { FiPlus, FiEdit3, FiTrash2, FiSave, FiX } from 'react-icons/fi';

const SkillsForm = ({ data, onAdd, onEdit, onDelete, editingIndex, setEditingIndex }) => {
  const safeData = Array.isArray(data) ? data : [];
  const [editingItem, setEditingItem] = useState(null);

  const handleEdit = (index) => {
    const item = safeData[index] || {};
    setEditingItem({ ...item });
    setEditingIndex(index);
  };

  const handleSave = () => {
    if (editingItem) {
      onEdit('skills', editingIndex, editingItem);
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

  const renderSkillItem = (item, index) => {
    if (!item || typeof item !== 'object') return null;
    const isEditing = editingIndex === index;
    const defaultItem = { name: '', level: 'Intermediate', category: 'Technical' };
    const currentEditing = isEditing ? (editingItem || defaultItem) : null;

    if (isEditing) {
      return (
        <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Skill Name *
              </label>
              <input
                type="text"
                value={currentEditing.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
                className="input"
                placeholder="e.g., JavaScript, Project Management"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Level
              </label>
              <select
                value={currentEditing.level || 'Intermediate'}
                onChange={(e) => handleChange('level', e.target.value)}
                className="input"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={currentEditing.category || 'Technical'}
                onChange={(e) => handleChange('category', e.target.value)}
                className="input"
              >
                <option value="Technical">Technical</option>
                <option value="Soft Skills">Soft Skills</option>
                <option value="Languages">Languages</option>
                <option value="Tools">Tools</option>
              </select>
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
        <div className="flex justify-between items-center">
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">{item?.name || 'Skill'}</h4>
            <div className="flex items-center space-x-4 mt-1">
              <span className="text-sm text-gray-600">{item?.level}</span>
              <span className="text-sm text-gray-500">•</span>
              <span className="text-sm text-gray-600">{item?.category}</span>
            </div>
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
              onClick={() => onDelete('skills', index)}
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
          <h3 className="text-lg font-semibold text-gray-900">Skills</h3>
          <p className="text-sm text-gray-600">Add your technical and soft skills</p>
        </div>
        <button
          onClick={() => onAdd('skills')}
          className="btn-primary flex items-center space-x-2"
        >
          <FiPlus className="w-4 h-4" />
          <span>Add Skill</span>
        </button>
      </div>

      {safeData.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No skills yet. Click "Add Skill" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {safeData.map((item, index) => renderSkillItem(item, index))}
        </div>
      )}
    </div>
  );
};

export default SkillsForm;
