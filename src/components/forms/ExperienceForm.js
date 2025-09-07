import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit3, FiTrash2, FiSave, FiX } from 'react-icons/fi';

const ExperienceForm = ({ data, onAdd, onEdit, onDelete, editingIndex, setEditingIndex }) => {
  const safeData = Array.isArray(data) ? data : [];
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    if (editingIndex !== null && editingItem == null) {
      const source = (Array.isArray(safeData) ? safeData[editingIndex] : null) || {
        company: '',
        position: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: '',
        achievements: []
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
      onEdit('experience', editingIndex, editingItem);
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

  const handleAchievementChange = (index, value) => {
    const achievements = [...(editingItem.achievements || [])];
    achievements[index] = value;
    handleChange('achievements', achievements);
  };

  const addAchievement = () => {
    const achievements = [...(editingItem.achievements || []), ''];
    handleChange('achievements', achievements);
  };

  const removeAchievement = (index) => {
    const achievements = editingItem.achievements.filter((_, i) => i !== index);
    handleChange('achievements', achievements);
  };

  const renderExperienceItem = (item, index) => {
    if (!item || typeof item !== 'object') return null;
    const isEditing = editingIndex === index;
    const defaultItem = {
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      achievements: []
    };
    const currentEditing = isEditing ? (editingItem || defaultItem) : null;

    if (isEditing) {
      return (
        <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company *
              </label>
              <input
                type="text"
                value={currentEditing.company || ''}
                onChange={(e) => handleChange('company', e.target.value)}
                className="input"
                placeholder="Company name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position *
              </label>
              <input
                type="text"
                value={currentEditing.position || ''}
                onChange={(e) => handleChange('position', e.target.value)}
                className="input"
                placeholder="Job title"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                value={currentEditing.location || ''}
                onChange={(e) => handleChange('location', e.target.value)}
                className="input"
                placeholder="City, State/Country"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date *
              </label>
              <input
                type="date"
                value={currentEditing.startDate || ''}
                onChange={(e) => handleChange('startDate', e.target.value)}
                className="input"
                required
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
                disabled={currentEditing.current}
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id={`current-${index}`}
                checked={currentEditing.current || false}
                onChange={(e) => handleChange('current', e.target.checked)}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor={`current-${index}`} className="ml-2 text-sm text-gray-700">
                I currently work here
              </label>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Description *
            </label>
            <textarea
              value={currentEditing.description || ''}
              onChange={(e) => handleChange('description', e.target.value)}
              className="input resize-none"
              rows={3}
              placeholder="Describe your role and responsibilities..."
              required
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Key Achievements
            </label>
            <div className="space-y-2">
              {currentEditing.achievements?.map((achievement, idx) => (
                <div key={idx} className="flex space-x-2">
                  <input
                    type="text"
                    value={achievement}
                    onChange={(e) => handleAchievementChange(idx, e.target.value)}
                    className="input flex-1"
                    placeholder="Enter an achievement"
                  />
                  <button
                    onClick={() => removeAchievement(idx)}
                    className="text-red-600 hover:text-red-700 p-2"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addAchievement}
                className="text-primary-600 hover:text-primary-700 text-sm flex items-center space-x-1"
              >
                <FiPlus className="w-3 h-3" />
                <span>Add Achievement</span>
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
            <h4 className="font-medium text-gray-900">{item?.position || 'Position'}</h4>
            <p className="text-sm text-gray-600">{item?.company || 'Company'}</p>
            {item?.location && <p className="text-sm text-gray-500">{item.location}</p>}
            <p className="text-sm text-gray-500">
              {item?.startDate && new Date(item.startDate).toLocaleDateString()} - 
              {item?.current ? 'Present' : (item?.endDate && new Date(item.endDate).toLocaleDateString())}
            </p>
            <p className="text-sm text-gray-700 mt-2">{item?.description}</p>
            {item?.achievements && item.achievements.length > 0 && (
              <ul className="text-sm text-gray-700 mt-2 list-disc list-inside space-y-1">
                {item.achievements.map((achievement, idx) => (
                  <li key={idx}>{achievement}</li>
                ))}
              </ul>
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
              onClick={() => onDelete('experience', index)}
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
          <h3 className="text-lg font-semibold text-gray-900">Work Experience</h3>
          <p className="text-sm text-gray-600">Add your professional work experience</p>
        </div>
        <button
          onClick={() => onAdd('experience')}
          className="btn-primary flex items-center space-x-2"
        >
          <FiPlus className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      {safeData.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No work experience yet. Click "Add Experience" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {safeData.map((item, index) => renderExperienceItem(item, index))}
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;
