export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Won' | 'Lost';
export interface Lead { _id: string; leadName: string; companyName: string; email: string; phone: string; industry: string; country: string; leadSource: string; status: LeadStatus; owner: string; expectedRevenue: number; createdAt: string; }
export interface User { id: string; name: string; email: string; role: string; }
