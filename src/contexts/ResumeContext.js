import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ResumeContext = createContext();

const initialState = {
  resumes: [],
  currentResume: null,
  templates: [],
  loading: false,
  error: null
};

const resumeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    case 'SET_RESUMES':
      return {
        ...state,
        resumes: action.payload,
        loading: false,
        error: null
      };
    case 'SET_CURRENT_RESUME':
      return {
        ...state,
        currentResume: action.payload,
        loading: false,
        error: null
      };
    case 'SET_TEMPLATES':
      return {
        ...state,
        templates: action.payload,
        loading: false,
        error: null
      };
    case 'ADD_RESUME':
      return {
        ...state,
        resumes: [action.payload, ...state.resumes],
        loading: false,
        error: null
      };
    case 'UPDATE_RESUME':
      return {
        ...state,
        resumes: state.resumes.map(resume => 
          resume.version === action.payload.version ? action.payload : resume
        ),
        currentResume: action.payload,
        loading: false,
        error: null
      };
    case 'DELETE_RESUME':
      return {
        ...state,
        resumes: state.resumes.filter(resume => resume.version !== action.payload),
        loading: false,
        error: null
      };
    default:
      return state;
  }
};

export const ResumeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  // Load templates
  const loadTemplates = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.get('/api/templates');
      dispatch({ type: 'SET_TEMPLATES', payload: res.data.templates });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load templates' });
    }
  };

  // Load user resumes
  const loadResumes = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.get('/api/resume');
      dispatch({ type: 'SET_RESUMES', payload: res.data.resumes });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load resumes' });
    }
  };

  // Load specific resume version
  const loadResume = async (version) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.get(`/api/resume/${version}`);
      dispatch({ type: 'SET_CURRENT_RESUME', payload: res.data.resume });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load resume' });
    }
  };

  // Load latest resume
  const loadLatestResume = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.get('/api/resume/latest');
      dispatch({ type: 'SET_CURRENT_RESUME', payload: res.data.resume });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load latest resume' });
    }
  };

  // Create new resume
  const createResume = async (resumeData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.post('/api/resume', resumeData);
      dispatch({ type: 'ADD_RESUME', payload: res.data.resume });
      toast.success('Resume created successfully!');
      return res.data.resume;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create resume';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
      return null;
    }
  };

  // Update resume
  const updateResume = async (version, resumeData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.put(`/api/resume/${version}`, resumeData);
      dispatch({ type: 'UPDATE_RESUME', payload: res.data.resume });
      toast.success('Resume updated successfully!');
      return res.data.resume;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update resume';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
      return null;
    }
  };

  // Delete resume
  const deleteResume = async (version) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await axios.delete(`/api/resume/${version}`);
      dispatch({ type: 'DELETE_RESUME', payload: version });
      toast.success('Resume deleted successfully!');
      return true;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete resume';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
      return false;
    }
  };

  // Duplicate resume
  const duplicateResume = async (version) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.post(`/api/resume/${version}/duplicate`);
      dispatch({ type: 'ADD_RESUME', payload: res.data.resume });
      toast.success('Resume duplicated successfully!');
      return res.data.resume;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to duplicate resume';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
      return null;
    }
  };

  // Rollback resume
  const rollbackResume = async (version) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await axios.post(`/api/resume/${version}/rollback`);
      dispatch({ type: 'ADD_RESUME', payload: res.data.resume });
      toast.success('Rollback successful!');
      return res.data.resume;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to rollback resume';
      toast.error(message);
      dispatch({ type: 'SET_ERROR', payload: message });
      return null;
    }
  };

  // Load templates on mount
  useEffect(() => {
    loadTemplates();
  }, []);

  return (
    <ResumeContext.Provider
      value={{
        ...state,
        loadTemplates,
        loadResumes,
        loadResume,
        loadLatestResume,
        createResume,
        updateResume,
        deleteResume,
        duplicateResume,
        rollbackResume
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
