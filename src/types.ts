/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'ta' | 'hi';
export type Theme = 'light' | 'dark';

export interface User {
  id: string;
  fullName: string;
  email: string;
  gender: string;
  dob: string;
  age: number;
  mobile: string;
  aadhaar?: string;
  state: string;
  district: string;
  areaType: 'Rural' | 'Urban';
}

export interface Application {
  id: string;
  schemeId: string;
  userId: string;
  status: 'Submitted' | 'Under Review' | 'Verification' | 'Approved';
  date: string;
  data: any;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
