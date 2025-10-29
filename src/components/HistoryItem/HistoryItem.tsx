import React from 'react';
import { Interview } from '../../types/history';
import './HistoryItem.css';
import { ClockCircleOutlined, DeleteOutlined, MoreOutlined } from '@ant-design/icons';

interface HistoryItemProps {
  interview: Interview;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ interview }) => {


  const getTypeButton = () => {
    switch (interview?.type ) {
        case 'more':
            return <MoreOutlined />
        case 'delete':
            return <DeleteOutlined />
        default:
            return null;
    }
};
  return (
    <div className="history-item">
      <div className="interview-name">{interview.name}</div>

      <div className="time-info">
        <span className="time-label">时间:</span>
        <ClockCircleOutlined />
        <span className="time-value">{interview.startTime}</span>
        <span>-</span>
        <ClockCircleOutlined />
        <span className="time-value">{interview.endTime}</span>
      </div>
      <div className="location-info">
        <span className="location-value">{interview.location}</span>
      </div>
      <div className="location-info">
        <span className="location-value">{interview.author}</span>
      </div>
     <div className='history-more-btn'>{getTypeButton()}</div>
    </div>
  );
};

export default HistoryItem;