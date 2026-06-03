import LeadFile from '../models/LeadFile.js';
import Activity from '../models/Activity.js';

export const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'File is required' });
    const file = await LeadFile.create({
      lead: req.params.leadId,
      fileName: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      uploadedBy: req.user._id
    });
    await Activity.create({ lead: req.params.leadId, user: req.user._id, type: 'File Uploaded', message: `${req.file.originalname} uploaded` });
    res.status(201).json(await file.populate('uploadedBy', 'name email'));
  } catch (error) { next(error); }
};

export const getFiles = async (req, res, next) => {
  try { res.json(await LeadFile.find({ lead: req.params.leadId }).populate('uploadedBy', 'name email').sort({ createdAt: -1 })); }
  catch (error) { next(error); }
};
