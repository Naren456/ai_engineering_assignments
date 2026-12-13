import { Briefcase, Heart, Smile } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Tone = 'professional' | 'friendly' | 'apologetic';

export interface ToneOption {
  id: Tone;
  label: string;
  description: string;
  icon: LucideIcon;
}

export const TONE_OPTIONS: ToneOption[] = [
  {
    id: 'professional',
    label: 'Professional',
    description: 'Clear and formal communication',
    icon: Briefcase,
  },
  {
    id: 'friendly',
    label: 'Friendly',
    description: 'Warm and approachable communication',
    icon: Smile,
  },
  {
    id: 'apologetic',
    label: 'Apologetic',
    description: 'Empathetic and apologetic communication',
    icon: Heart,
  },
];

export type Page = 'dashboard' | 'examples' | 'policies' | 'settings';

export type ResponseStatus = 'idle' | 'loading' | 'success' | 'error';

export interface SupportReplyRequest {
  customerName: string;
  complaint: string;
  tone: Tone;
}

export interface SupportReplyResponse {
  response: string;
}

export interface SupportExample {
  id: string;
  title: string;
  description: string;
  complaint: string;
}

export interface Policy {
  id: string;
  title: string;
  description: string;
}
