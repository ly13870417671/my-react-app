import React from 'react';
import StatusColumn from '../StatusColumn/StatusColumn';
import { meetingData } from '../../api/mockData';
import './MeetingItem.css';

const MeetingDashboard: React.FC = () => {
  return (
    <div className="meeting-dashboard">
      <div className="dashboard-container">
        <StatusColumn
          title="进行中"
          status="ongoing"
          meetings={meetingData.ongoing}
          color="#ff4d4f"
        />
        <StatusColumn
          title="暂停中"
          status="paused"
          meetings={meetingData.paused}
          color="#1890ff"
        />
        <StatusColumn
          title="未开始"
          status="upcoming"
          meetings={meetingData.upcoming}
          color="#faad14"
        />
         <StatusColumn
          title="历史数据"
          status="history"
          meetings={meetingData.history}
          color="#d9d9d9"
        />
      </div>
    </div>
  );
};

export default MeetingDashboard;