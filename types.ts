
import React from 'react';

export interface NoteContent {
  title: string;
  content: string[];
  code?: string;
  language?: 'html' | 'css' | 'javascript';
  subtopics?: {
    subtitle: string;
    details: string | string[];
    example?: string;
  }[];
}

export interface TopicData {
  id: string;
  name: string;
  fullTitle: string;
  icon?: React.ReactNode; // Changed to ReactNode to support inline SVGs directly if needed, or string
  sections: NoteContent[];
}

export type ActiveTopic = 'home' | 'about' | 'html' | 'css' | 'js' | 'contact';
