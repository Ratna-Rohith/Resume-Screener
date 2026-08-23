import {
  getCandidatesStore,
  getCandidateByIdStore,
  updateCandidateStatusStore,
} from '../utils/store.js';

export const getCandidates = async (req, res) => {
  try {
    const { screeningId, status, recommendation, search } = req.query;
    let candidates = await getCandidatesStore({ screeningId, status, recommendation });

    // Apply search filter if provided
    if (search && search.trim() !== '') {
      const term = search.toLowerCase().trim();
      candidates = candidates.filter(c =>
        c.name.toLowerCase().includes(term) ||
        (c.email && c.email.toLowerCase().includes(term)) ||
        (c.matchingSkills && c.matchingSkills.some(s => s.toLowerCase().includes(term)))
      );
    }

    // Sort by overallScore descending (Rank 1 is highest)
    candidates.sort((a, b) => (b.scores?.overallScore || 0) - (a.scores?.overallScore || 0));

    // Assign rank index
    const rankedCandidates = candidates.map((c, index) => ({
      ...c,
      rank: index + 1,
    }));

    res.json({
      success: true,
      count: rankedCandidates.length,
      data: rankedCandidates,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCandidateById = async (req, res) => {
  try {
    const candidate = await getCandidateByIdStore(req.params.id);
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found.' });
    }
    res.json({
      success: true,
      data: candidate,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateCandidateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['Shortlisted', 'Rejected', 'Under Review'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        error: `Invalid status. Must be one of: ${allowedStatuses.join(', ')}`,
      });
    }

    const updated = await updateCandidateStatusStore(req.params.id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Candidate not found for update.' });
    }

    res.json({
      success: true,
      message: `Candidate status updated to ${status}`,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
