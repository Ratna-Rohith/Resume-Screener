import Screening from '../models/Screening.js';
import Candidate from '../models/Candidate.js';
import { getDBStatus } from '../config/db.js';
import { INITIAL_DEMO_SCREENINGS, INITIAL_DEMO_CANDIDATES } from './demoData.js';

// In-Memory store fallback
let memoryScreenings = [...INITIAL_DEMO_SCREENINGS];
let memoryCandidates = [...INITIAL_DEMO_CANDIDATES];

export const getScreeningsStore = async () => {
  if (getDBStatus()) {
    try {
      const list = await Screening.find().sort({ createdAt: -1 });
      if (list.length > 0) return list;
      // Seed initial demo screenings to Mongo if empty
      await Screening.insertMany(INITIAL_DEMO_SCREENINGS);
      return await Screening.find().sort({ createdAt: -1 });
    } catch (e) {
      console.warn('[Store] Mongo query fallback to memory:', e.message);
    }
  }
  return memoryScreenings;
};

export const getScreeningByIdStore = async (id) => {
  if (getDBStatus()) {
    try {
      return await Screening.findById(id);
    } catch (e) {
      // ignore
    }
  }
  return memoryScreenings.find(s => String(s._id) === String(id)) || null;
};

export const createScreeningStore = async (screeningData) => {
  if (getDBStatus()) {
    try {
      const screening = new Screening(screeningData);
      return await screening.save();
    } catch (e) {
      console.warn('[Store] Mongo insert error, saving to memory:', e.message);
    }
  }
  const newScreening = {
    _id: `scr_${Date.now()}`,
    ...screeningData,
    createdAt: new Date(),
  };
  memoryScreenings.unshift(newScreening);
  return newScreening;
};

export const getCandidatesStore = async (query = {}) => {
  let candidates = [];
  if (getDBStatus()) {
    try {
      candidates = await Candidate.find().sort({ createdAt: -1 });
      if (candidates.length === 0 && memoryCandidates.length > 0) {
        // Seed initial demo candidates to Mongo if empty
        await Candidate.insertMany(INITIAL_DEMO_CANDIDATES);
        candidates = await Candidate.find().sort({ createdAt: -1 });
      }
    } catch (e) {
      candidates = memoryCandidates;
    }
  } else {
    candidates = memoryCandidates;
  }

  // Filter in memory if needed
  if (query.screeningId) {
    candidates = candidates.filter(c => String(c.screeningId) === String(query.screeningId));
  }
  if (query.status) {
    candidates = candidates.filter(c => c.status === query.status);
  }
  if (query.recommendation) {
    candidates = candidates.filter(c => c.recommendation === query.recommendation);
  }

  return candidates;
};

export const getCandidateByIdStore = async (id) => {
  if (getDBStatus()) {
    try {
      const c = await Candidate.findById(id);
      if (c) return c;
    } catch (e) {
      // fallback
    }
  }
  return memoryCandidates.find(c => String(c._id) === String(id)) || null;
};

export const createCandidateStore = async (candidateData) => {
  if (getDBStatus()) {
    try {
      const cand = new Candidate(candidateData);
      return await cand.save();
    } catch (e) {
      console.warn('[Store] Mongo save candidate error, fallback to memory:', e.message);
    }
  }
  const newCandidate = {
    _id: `cand_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    ...candidateData,
    createdAt: new Date(),
  };
  memoryCandidates.unshift(newCandidate);
  return newCandidate;
};

export const updateCandidateStatusStore = async (id, status) => {
  if (getDBStatus()) {
    try {
      const cand = await Candidate.findByIdAndUpdate(id, { status }, { new: true });
      if (cand) return cand;
    } catch (e) {
      // fallback
    }
  }
  const cand = memoryCandidates.find(c => String(c._id) === String(id));
  if (cand) {
    cand.status = status;
    return cand;
  }
  return null;
};
