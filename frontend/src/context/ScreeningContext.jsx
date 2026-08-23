import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCandidates as fetchCandidatesApi, updateCandidateStatus as updateStatusApi } from '../services/api';

const ScreeningContext = createContext();

export const ScreeningProvider = ({ children }) => {
  const [candidates, setCandidates] = useState([]);
  const [selectedScreeningId, setSelectedScreeningId] = useState(null);
  const [loadingCandidates, setLoadingCandidates] = useState(false);

  const loadCandidates = async (params = {}) => {
    setLoadingCandidates(true);
    try {
      const res = await fetchCandidatesApi(params);
      if (res.data && res.data.data) {
        setCandidates(res.data.data);
      }
    } catch (err) {
      console.error('[ScreeningContext] Error loading candidates:', err);
    } finally {
      setLoadingCandidates(false);
    }
  };

  useEffect(() => {
    loadCandidates();
  }, [selectedScreeningId]);

  const updateCandidateStatusInState = async (candidateId, newStatus) => {
    try {
      const res = await updateStatusApi(candidateId, newStatus);
      if (res.data && res.data.data) {
        setCandidates(prev =>
          prev.map(c => (c._id === candidateId ? { ...c, status: newStatus } : c))
        );
      }
      return true;
    } catch (err) {
      console.error('[ScreeningContext] Error updating status:', err);
      return false;
    }
  };

  return (
    <ScreeningContext.Provider
      value={{
        candidates,
        setCandidates,
        selectedScreeningId,
        setSelectedScreeningId,
        loadingCandidates,
        reloadCandidates: loadCandidates,
        updateCandidateStatus: updateCandidateStatusInState,
      }}
    >
      {children}
    </ScreeningContext.Provider>
  );
};

export const useScreening = () => useContext(ScreeningContext);
