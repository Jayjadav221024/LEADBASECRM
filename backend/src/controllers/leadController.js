import Lead from '../models/Lead.js';
import Activity from '../models/Activity.js';

const logActivity = (lead, user, type, message, metadata = {}) => Activity.create({ lead, user, type, message, metadata });

export const createLead = async (req, res, next) => {
  try {
    const lead = await Lead.create({ ...req.body, createdBy: req.user._id });
    await logActivity(lead._id, req.user._id, 'Lead Created', `Lead ${lead.leadName} created`);
    res.status(201).json(lead);
  } catch (error) { next(error); }
};

export const getLeads = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 10, 100);
    const skip = (page - 1) * limit;
    const sortBy = req.query.sortBy || 'createdAt';
    const order = req.query.order === 'asc' ? 1 : -1;
    const filter = {};
    ['status', 'industry', 'leadSource', 'owner', 'country'].forEach(key => { if (req.query[key]) filter[key] = req.query[key]; });
    if (req.query.startDate || req.query.endDate) {
      filter.createdAt = {};
      if (req.query.startDate) filter.createdAt.$gte = new Date(req.query.startDate);
      if (req.query.endDate) filter.createdAt.$lte = new Date(req.query.endDate);
    }
    if (req.query.search) {
      filter.$or = [
        { leadName: new RegExp(req.query.search, 'i') },
        { companyName: new RegExp(req.query.search, 'i') },
        { email: new RegExp(req.query.search, 'i') }
      ];
    }
    const [leads, total] = await Promise.all([
      Lead.find(filter).sort({ [sortBy]: order }).skip(skip).limit(limit).lean(),
      Lead.countDocuments(filter)
    ]);
    res.json({ leads, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
};

export const getLead = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id).lean();
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json(lead);
  } catch (error) { next(error); }
};

export const updateLead = async (req, res, next) => {
  try {
    const oldLead = await Lead.findById(req.params.id);
    if (!oldLead) return res.status(404).json({ message: 'Lead not found' });
    const oldStatus = oldLead.status;
    const oldOwner = oldLead.owner;
    Object.assign(oldLead, req.body);
    await oldLead.save();
    await logActivity(oldLead._id, req.user._id, 'Lead Updated', `Lead ${oldLead.leadName} updated`);
    if (oldStatus !== oldLead.status) await logActivity(oldLead._id, req.user._id, 'Status Changed', `Status changed from ${oldStatus} to ${oldLead.status}`);
    if (oldOwner !== oldLead.owner) await logActivity(oldLead._id, req.user._id, 'Owner Changed', `Owner changed from ${oldOwner} to ${oldLead.owner}`);
    res.json(oldLead);
  } catch (error) { next(error); }
};

export const deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    res.json({ message: 'Lead deleted' });
  } catch (error) { next(error); }
};
