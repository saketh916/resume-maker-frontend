import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useResume } from '../contexts/ResumeContext';
import { useAuth } from '../contexts/AuthContext';
import ResumeForm from '../components/ResumeForm';
import ResumePreview from '../components/ResumePreview';
import { FiSave, FiDownload, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi';

const ResumeBuilder = () => {
  const { version } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, token, isAuthenticated } = useAuth();
  const { 
    currentResume, 
    loading, 
    loadResume, 
    loadLatestResume, 
    createResume, 
    updateResume 
  } = useResume();

  const [resumeData, setResumeData] = useState(null);
  const [showPreview, setShowPreview] = useState(true);
  const [saving, setSaving] = useState(false);

  // Initialize resume data
  useEffect(() => {
    const initializeResume = async () => {
      if (version) {
        // Require auth to load a protected resume
        if (!isAuthenticated || !token) {
          return; // wait until auth restores or user logs in
        }
        try {
          await loadResume(parseInt(version));
        } catch (e) {
          // noop; errors handled in context
        }
      } else {
        // Creating new resume
        const template = searchParams.get('template') || 'modern';
        const newResumeData = {
          template,
          personalInfo: {
            firstName: user?.firstName || '',
            lastName: user?.lastName || '',
            email: user?.email || '',
            phone: '',
            address: '',
            city: '',
            state: '',
            zipCode: '',
            linkedin: '',
            github: '',
            website: '',
            summary: ''
          },
          education: [],
          experience: [],
          skills: [],
          projects: [],
          certifications: [],
          languages: []
        };
        setResumeData(newResumeData);
      }
    };

    initializeResume();
  }, [version, searchParams, user, token, isAuthenticated, loadResume]);

  // Update resume data when currentResume changes
  useEffect(() => {
    if (currentResume) {
      // Sanitize arrays to remove nulls/non-objects where needed
      const sanitizeArray = (arr) => (Array.isArray(arr) ? arr.filter(Boolean) : []);
      const sanitized = {
        ...currentResume,
        education: sanitizeArray(currentResume.education),
        experience: sanitizeArray(currentResume.experience),
        skills: sanitizeArray(currentResume.skills),
        projects: sanitizeArray(currentResume.projects),
        certifications: sanitizeArray(currentResume.certifications),
        languages: sanitizeArray(currentResume.languages)
      };
      setResumeData(sanitized);
    }
  }, [currentResume]);

  const handleFormChange = (section, data) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const handleSave = async () => {
    if (!resumeData) return;

    setSaving(true);
    try {
      if (version) {
        // Update existing resume
        await updateResume(parseInt(version), resumeData);
      } else {
        // Create new resume
        const newResume = await createResume(resumeData);
        if (newResume) {
          navigate(`/builder/${newResume.version}`);
        }
      }
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = () => {
    // This will be implemented in the PDF export feature
    console.log('Downloading resume...');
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
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="btn-outline flex items-center space-x-2"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {version ? `Edit Resume v${version}` : 'Create New Resume'}
            </h1>
            <p className="text-gray-600">
              {version ? 'Edit your resume' : 'Build your professional resume'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="btn-outline flex items-center space-x-2"
          >
            {showPreview ? (
              <>
                <FiEyeOff className="w-4 h-4" />
                <span>Hide Preview</span>
              </>
            ) : (
              <>
                <FiEye className="w-4 h-4" />
                <span>Show Preview</span>
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="btn-outline flex items-center space-x-2"
          >
            <FiDownload className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary flex items-center space-x-2"
          >
            {saving ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : (
              <FiSave className="w-4 h-4" />
            )}
            <span>{saving ? 'Saving...' : 'Save Resume'}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`grid gap-6 ${showPreview ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        {/* Form Section */}
        <div className="space-y-6">
          <ResumeForm
            resumeData={resumeData}
            onChange={handleFormChange}
          />
        </div>

        {/* Preview Section */}
        {showPreview && (
          <div className="lg:sticky lg:top-6">
            <div className="card">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Live Preview</h2>
                <p className="text-sm text-gray-600">See your changes in real-time</p>
              </div>
              <div className="p-6">
                <ResumePreview resumeData={resumeData} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeBuilder;
