import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useResume } from '../contexts/ResumeContext';
import { FiArrowRight, FiCheck } from 'react-icons/fi';

const TemplateSelector = () => {
  const { templates, loading } = useResume(); // removed loadTemplates
  const navigate = useNavigate();

  const handleTemplateSelect = (templateId) => {
    navigate(`/builder?template=${templateId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Choose Your Template</h1>
        <p className="text-gray-600 mt-2">
          Select a professional template to start building your resume
        </p>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {templates.map((template) => (
          <div key={template.id} className="card overflow-hidden hover:shadow-lg transition-shadow">
            {/* Template Preview */}
            <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-600">
                      {template.name.charAt(0)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">Template Preview</p>
                </div>
              </div>
              {/* Template Badge */}
              <div className="absolute top-2 right-2">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  {template.category}
                </span>
              </div>
            </div>

            {/* Template Info */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {template.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {template.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Features:</h4>
                <ul className="space-y-1">
                  {template.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <FiCheck className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleTemplateSelect(template.id)}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <span>Use This Template</span>
                <FiArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Alternative Options */}
      <div className="mt-12 text-center">
        <div className="inline-flex items-center space-x-4">
          <span className="text-gray-500">Or</span>
          <Link
            to="/builder"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Start with a blank template
          </Link>
          <span className="text-gray-500">•</span>
          <Link
            to="/dashboard"
            className="text-gray-600 hover:text-gray-700 font-medium"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TemplateSelector;
