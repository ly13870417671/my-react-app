export interface Interview {
    type: string;
    startTime: string;
    endTime: string;
    starTime: string;
    author: string;
    id: string;
    name: string;
    time: string;
    location: string;
  }
  
  export interface HistoryGroup {
    id: string;
    project: string;
    game: string;
    dateRange: string;
    location: string;
    creator: string;
    collaborators: string;
    interviews: Interview[];
    author:string
  }