import { Complaint, ComplaintStatus, Contact, MessItem, Notice, OutpassRequest, Priority } from './types';

export const MOCK_NOTICES: Notice[] = [
  {
    id: '1',
    title: 'Semester End Cleaning Drive',
    content: 'All students are requested to clear their rooms before leaving for semester break. Bins will be provided on each floor.',
    date: '2023-10-25',
    type: 'General',
    isImportant: true,
  },
  {
    id: '2',
    title: 'Guest Policy Update',
    content: 'Guests are now allowed until 8:00 PM on weekends only. Please sign them in at the main gate.',
    date: '2023-10-24',
    type: 'Rule',
    isImportant: false,
  },
  {
    id: '3',
    title: 'Diwali Night Celebration',
    content: 'Join us for music, lights, and special dinner at the Mess Hall. Dress code: Traditional.',
    date: '2023-10-20',
    type: 'Event',
    isImportant: false,
  }
];

export const MOCK_MENU: MessItem[] = [
  { id: '1', type: 'Breakfast', name: 'Aloo Paratha with Curd', description: 'Stuffed potato flatbread served with fresh yogurt and pickle.' },
  { id: '2', type: 'Lunch', name: 'Rajma Chawal', description: 'Kidney beans curry with steamed basmati rice and mixed salad.' },
  { id: '3', type: 'Snacks', name: 'Vegetable Samosa', description: 'Crispy pastry filled with spiced potatoes and peas.' },
  { id: '4', type: 'Dinner', name: 'Paneer Butter Masala', description: 'Cottage cheese in rich tomato gravy served with naan.' },
];

export const MOCK_CONTACTS: Contact[] = [
  { name: 'Ambulance', role: 'Medical Emergency', phone: '102', isEmergency: true },
  { name: 'Campus Security', role: 'Security', phone: '+91 98765 43210', isEmergency: true },
  { name: 'Dr. Sharma', role: 'Hostel Warden', phone: '+91 99887 76655', isEmergency: false },
  { name: 'Mr. Singh', role: 'Electrician', phone: '+91 91234 56789', isEmergency: false },
];

export const MOCK_COMPLAINTS: Complaint[] = [
  {
    id: '101',
    title: 'Leaking Tap in Washroom',
    description: 'The second tap from the left in the 3rd floor washroom is dripping continuously.',
    category: 'Plumbing',
    priority: Priority.Low,
    status: ComplaintStatus.Pending,
    createdAt: new Date('2023-10-26'),
  },
  {
    id: '102',
    title: 'Fan making loud noise',
    description: 'Ceiling fan in room 304 is wobbling and making a loud grinding noise.',
    category: 'Electrical',
    priority: Priority.Medium,
    status: ComplaintStatus.In_Progress,
    createdAt: new Date('2023-10-25'),
  }
];

export const MOCK_OUTPASSES: OutpassRequest[] = [
  {
    id: 'OP-001',
    destination: 'Home (Delhi)',
    reason: 'Sister\'s Wedding',
    fromDate: '2023-11-01',
    toDate: '2023-11-05',
    status: 'Approved',
  }
];