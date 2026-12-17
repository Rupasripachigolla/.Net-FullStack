export interface Student {
  id: number; name: string; roll: string; department: string; image: string;
}

export const STUDENTS: Student[] = [
  { id: 101, name: 'Anitha', roll: '23CSE01', department: 'CSE', image: 'https://i.pravatar.cc/150?img=5' },
  { id: 102, name: 'Ravi',   roll: '23ECE02', department: 'ECE', image: 'https://i.pravatar.cc/150?img=12' },
  { id: 103, name: 'Sneha',  roll: '23IT03',  department: 'IT',  image: 'https://i.pravatar.cc/150?img=9' },
  { id: 104, name: 'Kiran',  roll: '23CSE04', department: 'CSE', image: 'https://i.pravatar.cc/150?img=13' },
  { id: 105, name: 'Divya',  roll: '23ECE05', department: 'ECE', image: 'https://i.pravatar.cc/150?img=16' },
  { id: 106, name: 'Arjun',  roll: '23IT06',  department: 'IT',  image: 'https://i.pravatar.cc/150?img=15' },
];