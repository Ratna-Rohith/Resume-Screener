import {
  createScreeningStore,
  getScreeningsStore,
  getScreeningByIdStore,
} from '../utils/store.js';

export const createScreening = async (req, res) => {
  try {
    const { title, jobDescription } = req.body;
    if (!title || !jobDescription) {
      return res.status(400).json({ error: 'Title and Job Description are required fields.' });
    }

    const newScreening = await createScreeningStore({
      title,
      jobDescription,
    });

    res.status(201).json({
      success: true,
      message: 'Screening created successfully',
      data: newScreening,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getScreenings = async (req, res) => {
  try {
    const screenings = await getScreeningsStore();
    res.json({
      success: true,
      count: screenings.length,
      data: screenings,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getScreeningById = async (req, res) => {
  try {
    const screening = await getScreeningByIdStore(req.params.id);
    if (!screening) {
      return res.status(404).json({ error: 'Screening session not found.' });
    }
    res.json({
      success: true,
      data: screening,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
