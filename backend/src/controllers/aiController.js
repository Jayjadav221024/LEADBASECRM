import OpenAI from 'openai';
import Lead from '../models/Lead.js';

export const leadSummary = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.leadId).lean();
    if (!lead) return res.status(404).json({ message: 'Lead not found' });
    if (!process.env.OPENAI_API_KEY) {
      return res.json({ summary: `${lead.leadName} from ${lead.companyName} is a ${lead.status} lead in ${lead.industry}. Suggested next step: send a personalized follow-up email and confirm budget/timeline.` });
    }
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: `Create a concise CRM sales lead summary and next action for: ${JSON.stringify(lead)}` }]
    });
    res.json({ summary: completion.choices[0].message.content });
  } catch (error) { next(error); }
};
