import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit3, FiTrash2, FiSave, FiX } from 'react-icons/fi';

const EducationForm = ({ data, onAdd, onEdit, onDelete, editingIndex, setEditingIndex }) => {
  const safeData = Array.isArray(data) ? data : [];
  const [editingItem, setEditingItem] = useState(null);

  // Initialize editing item when an index is selected (e.g., after Add)
  useEffect(() => {
    if (editingIndex !== null && editingItem == null) {
      const source = (Array.isArray(safeData) ? safeData[editingIndex] : null) || {
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        endDate: '',
        gpa: '',
        description: ''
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
      onEdit('education', editingIndex, editingItem);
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

  const renderEducationItem = (item, index) => {
    // Skip null, undefined, or non-object items
    if (!item || typeof item !== 'object') {
      return null;
    }
    
    const isEditing = editingIndex === index;
    const defaultItem = {
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      gpa: '',
      description: ''
    };
    const currentEditing = isEditing ? (editingItem || defaultItem) : null;

    if (isEditing) {
      return (
        <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Institution *
              </label>
              <input
                type="text"
                value={currentEditing.institution || ''}
                onChange={(e) => handleChange('institution', e.target.value)}
                className="input"
                placeholder="University/College name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Degree *
              </label>
              <input
                type="text"
                value={currentEditing.degree || ''}
                onChange={(e) => handleChange('degree', e.target.value)}
                className="input"
                placeholder="e.g., Bachelor's, Master's"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Field of Study *
              </label>
              <input
                type="text"
                value={currentEditing.field || ''}
                onChange={(e) => handleChange('field', e.target.value)}
                className="input"
                placeholder="e.g., Computer Science"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                GPA
              </label>
              <input
                type="text"
                value={currentEditing.gpa || ''}
                onChange={(e) => handleChange('gpa', e.target.value)}
                className="input"
                placeholder="e.g., 3.8/4.0"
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
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={currentEditing.description || ''}
              onChange={(e) => handleChange('description', e.target.value)}
              className="input resize-none"
              rows={3}
              placeholder="Describe your academic achievements, relevant coursework, etc."
            />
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
            <h4 className="font-medium text-gray-900">{item?.institution || 'Institution'}</h4>
            <p className="text-sm text-gray-600">
              {(item?.degree || 'Degree')} in {(item?.field || 'Field of Study')}
            </p>
            <p className="text-sm text-gray-500">
              {item?.startDate && new Date(item.startDate).getFullYear()} - 
              {item?.endDate ? new Date(item.endDate).getFullYear() : 'Present'}
            </p>
            {item?.gpa && <p className="text-sm text-gray-500">GPA: {item.gpa}</p>}
            {item?.description && (
              <p className="text-sm text-gray-700 mt-2">{item.description}</p>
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
              onClick={() => onDelete('education', index)}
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
          <h3 className="text-lg font-semibold text-gray-900">Education</h3>
          <p className="text-sm text-gray-600">Add your educational background</p>
        </div>
        <button
          onClick={() => onAdd('education')}
          className="btn-primary flex items-center space-x-2"
        >
          <FiPlus className="w-4 h-4" />
          <span>Add Education</span>
        </button>
      </div>

      {safeData.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No education entries yet. Click "Add Education" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {safeData.map((item, index) => renderEducationItem(item, index))}
        </div>
      )}
    </div>
  );
};

export default EducationForm;
