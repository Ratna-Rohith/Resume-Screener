import { getCandidatesStore, getScreeningsStore } from '../utils/store.js';

export const getAnalytics = async (req, res) => {
  try {
    const candidates = await getCandidatesStore();
    const screenings = await getScreeningsStore();

    const totalCandidates = candidates.length;
    const resumesProcessed = candidates.length;
    const shortlistedCandidates = candidates.filter(c => c.status === 'Shortlisted').length;
    const rejectedCandidates = candidates.filter(c => c.status === 'Rejected').length;
    const underReviewCandidates = candidates.filter(c => c.status === 'Under Review').length;

    const totalScore = candidates.reduce((acc, c) => acc + (c.scores?.overallScore || 0), 0);
    const averageMatchScore = totalCandidates > 0 ? Math.round(totalScore / totalCandidates) : 0;

    // Score distribution categories
    const scoreDistribution = {
      excellent: candidates.filter(c => (c.scores?.overallScore || 0) >= 80).length,
      good: candidates.filter(c => (c.scores?.overallScore || 0) >= 60 && (c.scores?.overallScore || 0) < 80).length,
      partial: candidates.filter(c => (c.scores?.overallScore || 0) >= 40 && (c.scores?.overallScore || 0) < 60).length,
      low: candidates.filter(c => (c.scores?.overallScore || 0) < 40).length,
    };

    // Skill frequencies calculation
    const skillCounts = {};
    const missingSkillCounts = {};

    candidates.forEach(c => {
      const skills = c.matchingSkills || c.extractedData?.skills || [];
      skills.forEach(s => {
        if (s) {
          const key = s.trim();
          skillCounts[key] = (skillCounts[key] || 0) + 1;
        }
      });

      const missing = c.missingSkills || [];
      missing.forEach(s => {
        if (s) {
          const key = s.trim();
          missingSkillCounts[key] = (missingSkillCounts[key] || 0) + 1;
        }
      });
    });

    const mostCommonSkills = Object.entries(skillCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const mostMissingSkills = Object.entries(missingSkillCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    // Top 5 Candidates
    const top5Candidates = [...candidates]
      .sort((a, b) => (b.scores?.overallScore || 0) - (a.scores?.overallScore || 0))
      .slice(0, 5)
      .map((c, i) => ({
        rank: i + 1,
        id: c._id,
        name: c.name,
        email: c.email,
        score: c.scores?.overallScore || 0,
        recommendation: c.recommendation,
        status: c.status,
      }));

    res.json({
      success: true,
      data: {
        totalCandidates,
        resumesProcessed,
        shortlistedCandidates,
        rejectedCandidates,
        underReviewCandidates,
        totalScreenings: screenings.length,
        averageMatchScore,
        scoreDistribution,
        mostCommonSkills,
        mostMissingSkills,
        top5Candidates,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
