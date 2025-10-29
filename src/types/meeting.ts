export type MeetingStatus = 'ongoing' | 'paused' | 'upcoming' | 'history';

export interface Meeting {
  id: string;
  project: string;
  game: string;
  name: string;
  desc?:string;
  creator: string;
  collaborators: string;
  startTime?: string;
  endTime?: string;
  location: string;
  status: MeetingStatus;
  dateRange?:string;
  interviews?:unknown[];
}

export interface MeetingData {
  ongoing: Meeting[];
  paused: Meeting[];
  upcoming: Meeting[];
  history: Meeting[];
}