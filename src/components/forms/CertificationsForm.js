import React, { useState } from 'react';
import { FiPlus, FiEdit3, FiTrash2, FiSave, FiX } from 'react-icons/fi';

const CertificationsForm = ({ data, onAdd, onEdit, onDelete, editingIndex, setEditingIndex }) => {
  const safeData = Array.isArray(data) ? data : [];
  const [editingItem, setEditingItem] = useState(null);

  const handleEdit = (index) => {
    const item = safeData[index] || {};
    setEditingItem({ ...item });
    setEditingIndex(index);
  };

  const handleSave = () => {
    if (editingItem) {
      onEdit('certifications', editingIndex, editingItem);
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

  const renderCertificationItem = (item, index) => {
    if (!item || typeof item !== 'object') return null;
    const isEditing = editingIndex === index;
    const defaultItem = { name: '', issuer: '', date: '', link: '' };
    const currentEditing = isEditing ? (editingItem || defaultItem) : null;

    if (isEditing) {
      return (
        <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Certification Name *
              </label>
              <input
                type="text"
                value={currentEditing.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
                className="input"
                placeholder="e.g., AWS Certified Solutions Architect"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Issuing Organization *
              </label>
              <input
                type="text"
                value={currentEditing.issuer || ''}
                onChange={(e) => handleChange('issuer', e.target.value)}
                className="input"
                placeholder="e.g., Amazon Web Services"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date Earned *
              </label>
              <input
                type="date"
                value={currentEditing.date || ''}
                onChange={(e) => handleChange('date', e.target.value)}
                className="input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Certificate Link
              </label>
              <input
                type="url"
                value={currentEditing.link || ''}
                onChange={(e) => handleChange('link', e.target.value)}
                className="input"
                placeholder="https://..."
              />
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
            <h4 className="font-medium text-gray-900">{item?.name || 'Certification'}</h4>
            <p className="text-sm text-gray-600">{item?.issuer}</p>
            <p className="text-sm text-gray-500">
              {item?.date && new Date(item.date).toLocaleDateString()}
            </p>
            {item?.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:underline text-sm"
              >
                View Certificate
              </a>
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
              onClick={() => onDelete('certifications', index)}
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
          <h3 className="text-lg font-semibold text-gray-900">Certifications</h3>
          <p className="text-sm text-gray-600">Add your professional certifications</p>
        </div>
        <button
          onClick={() => onAdd('certifications')}
          className="btn-primary flex items-center space-x-2"
        >
          <FiPlus className="w-4 h-4" />
          <span>Add Certification</span>
        </button>
      </div>

      {safeData.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No certifications yet. Click "Add Certification" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {safeData.map((item, index) => renderCertificationItem(item, index))}
        </div>
      )}
    </div>
  );
};

export default CertificationsForm;

