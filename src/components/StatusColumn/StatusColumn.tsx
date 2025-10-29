import React from 'react';
import MeetingCard from '../MeetingCard/MeetingCard';
import { Meeting } from '../../types/meeting';
import './StatusColumn.css';

interface StatusColumnProps {
  title: string;
  status: Meeting['status'];
  meetings: Meeting[];
  color: string;
}

const StatusColumn: React.FC<StatusColumnProps> = ({ title, status, meetings, color }) => {
  return (
    <div className="status-column">
      <div className="column-header">
        <h3 className="column-title">{title}</h3>
      </div>
      
      <div className="meeting-cards">
        {meetings.map((meeting) => (
          <MeetingCard 
            key={meeting.id} 
            meeting={meeting} 
            status={status}
            statusColor={color}
          />
        ))}
      </div>
    </div>
  );
};

export default StatusColumn;