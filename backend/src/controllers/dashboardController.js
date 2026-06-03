import Lead from '../models/Lead.js';

export const dashboard = async (req, res, next) => {
  try {
    const [totalLeads, qualifiedLeads, wonLeads, lostLeads, byIndustry, byStatus] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'Qualified' }),
      Lead.countDocuments({ status: 'Won' }),
      Lead.countDocuments({ status: 'Lost' }),
      Lead.aggregate([{ $group: { _id: '$industry', value: { $sum: 1 } } }, { $project: { name: '$_id', value: 1, _id: 0 } }]),
      Lead.aggregate([{ $group: { _id: '$status', value: { $sum: 1 } } }, { $project: { name: '$_id', value: 1, _id: 0 } }])
    ]);
    res.json({ cards: { totalLeads, qualifiedLeads, wonLeads, lostLeads }, byIndustry, byStatus });
  } catch (error) { next(error); }
};
