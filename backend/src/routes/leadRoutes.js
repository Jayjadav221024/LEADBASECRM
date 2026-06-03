import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { createLead, deleteLead, getLead, getLeads, updateLead } from '../controllers/leadController.js';
import { getActivities } from '../controllers/activityController.js';
import { addNote, deleteNote, getNotes, updateNote } from '../controllers/noteController.js';
import { getFiles, uploadFile } from '../controllers/fileController.js';
import { leadSummary } from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
fs.mkdirSync('uploads', { recursive: true });
const storage = multer.diskStorage({ destination: 'uploads/', filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`) });
const allowed = ['.pdf', '.docx', '.png', '.jpg', '.jpeg'];
const upload = multer({ storage, fileFilter: (_req, file, cb) => allowed.includes(path.extname(file.originalname).toLowerCase()) ? cb(null, true) : cb(new Error('Unsupported file type')) });

router.use(protect);
router.route('/').get(getLeads).post(createLead);
router.route('/:id').get(getLead).put(updateLead).delete(deleteLead);
router.get('/:leadId/activities', getActivities);
router.route('/:leadId/notes').get(getNotes).post(addNote);
router.route('/:leadId/notes/:noteId').put(updateNote).delete(deleteNote);
router.route('/:leadId/files').get(getFiles).post(upload.single('file'), uploadFile);
router.post('/:leadId/ai-summary', leadSummary);
export default router;
