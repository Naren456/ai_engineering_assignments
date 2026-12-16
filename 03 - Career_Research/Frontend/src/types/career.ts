export interface CareerRequest {
  targetRole: string;
  currentSkills: string[];
  experienceLevel: string;
  location: string;
  weeksAvailable?: number;
}

export const EXPERIENCE_LEVELS: string[] = [
  'Fresher',
  'Entry Level',
  'Mid-Level',
  'Senior',
  'Lead',
];

export const LOCATIONS: string[] = [
  'India',
  'Remote',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'Global',
];
