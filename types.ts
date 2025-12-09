export enum Priority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Critical = 'Critical'
}

export enum ComplaintStatus {
  Pending = 'Pending',
  In_Progress = 'In Progress',
  Resolved = 'Resolved'
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  status: ComplaintStatus;
  createdAt: Date;
  aiAnalysis?: string;
}

export interface MessItem {
  id: string;
  name: string;
  type: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner';
  description: string;
  calories?: number;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  type: 'Event' | 'Rule' | 'General';
  isImportant: boolean;
}

export interface OutpassRequest {
  id: string;
  destination: string;
  reason: string;
  fromDate: string;
  toDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface Contact {
  name: string;
  role: string;
  phone: string;
  isEmergency: boolean;
}