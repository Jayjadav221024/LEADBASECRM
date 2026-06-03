import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: { type: String, required: true },
  message: { type: String, required: true },
  metadata: { type: Object, default: {} }
}, { timestamps: true });

export default mongoose.model('Activity', activitySchema);
