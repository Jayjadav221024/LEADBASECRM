import Activity from '../models/Activity.js';
export const getActivities = async (req, res, next) => {
  try { res.json(await Activity.find({ lead: req.params.leadId }).populate('user', 'name email').sort({ createdAt: 1 })); }
  catch (error) { next(error); }
};
