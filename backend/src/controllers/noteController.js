import Note from '../models/Note.js';
import Activity from '../models/Activity.js';

export const getNotes = async (req, res, next) => {
  try { res.json(await Note.find({ lead: req.params.leadId }).populate('author', 'name email').sort({ createdAt: -1 })); }
  catch (error) { next(error); }
};
export const addNote = async (req, res, next) => {
  try {
    const note = await Note.create({ lead: req.params.leadId, author: req.user._id, content: req.body.content });
    await Activity.create({ lead: req.params.leadId, user: req.user._id, type: 'Note Added', message: 'New note added' });
    res.status(201).json(await note.populate('author', 'name email'));
  } catch (error) { next(error); }
};
export const updateNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndUpdate({ _id: req.params.noteId, author: req.user._id }, { content: req.body.content }, { new: true }).populate('author', 'name email');
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (error) { next(error); }
};
export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.noteId, author: req.user._id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json({ message: 'Note deleted' });
  } catch (error) { next(error); }
};
