import mongoose from 'mongoose';

const screeningSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  jobDescription: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Screening || mongoose.model('Screening', screeningSchema);
