import React, { useState } from 'react';
import { Meeting } from '../../types/meeting';
import './MeetingCard.css';
import { CaretDownOutlined, CaretRightOutlined, DoubleRightOutlined, EllipsisOutlined, MoreOutlined } from '@ant-design/icons';
import HistoryItem from '../HistoryItem/HistoryItem';
import { Button } from 'antd';

interface MeetingCardProps {
    meeting: Meeting;
    status: Meeting['status'];
    statusColor: string;
}

const MeetingCard: React.FC<MeetingCardProps> = ({ meeting, status, statusColor }) => {
    console.log('status', status);
    const [open, setOpen] = useState(false)
    const getActionButton = () => {
        switch (status) {
            case 'ongoing':
                return <Button  className="action-button enter-live">进入直播</Button>;
            case 'paused':
                return <Button className="action-button continue-live">继续直播</Button>;
            case 'upcoming':
                return <Button className="action-button start-live">开始直播</Button>;
            default:
                return null;
        }
    };
    const handleOpen = () => {
        setOpen(!open)
    }
    return (
        <>
            <div className="meeting-card" style={{ borderLeftColor: statusColor }}>
                <div className='card-container'>
                    <div className="card-content">
                        <div className="card-header">
                            <div className="project-tags">
                                <span className="project-tag">{meeting.project}</span>
                                <span className="game-tag">{meeting.game}</span>
                            </div>
                        </div>
                        <div className='meeting-container'>
                            {meeting.interviews?.length && <div className='meeting-btn' onClick={handleOpen}>
                                {open ? <CaretDownOutlined /> : <CaretRightOutlined />}
                            </div>}
                            <div className="meeting-name">
                                <span>{meeting.name}</span>
                                {meeting.desc && <span className='meeting-icons'><DoubleRightOutlined /></span>}
                                <span>{meeting.desc}</span>
                            </div>
                        </div>
                        <div className="meeting-meta">
                            <div className="meta-item">
                                <span className="meta-label">创建者</span>
                                <span className="meta-value">{meeting.creator}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">协作者</span>
                                <span className="meta-value">{meeting.collaborators}</span>
                            </div>
                        </div>

                    </div>
                    {status === 'history' ? <div className="meeting-time">
                        <div>{meeting.dateRange}</div>
                    </div> :
                        <div className="meeting-time">
                            <div>{meeting.startTime}</div>
                            <div>|</div>
                            <div>{meeting.endTime}</div>
                        </div>
                    }
                    <div className="meeting-location">
                        <div>{meeting.location}</div>
                        {meeting.interviews?.length && <div className='meeting-center'><EllipsisOutlined /></div>}
                    </div>

                    <div className="card-actions">
                        {getActionButton()}
                        <div className='more-btn'><MoreOutlined /></div>
                    </div>
                </div>
                {open &&
                    <div className="history-items">
                        {meeting?.interviews?.map((item: any) => (
                            <HistoryItem key={item.id} interview={item} />
                        ))}
                    </div>}
            </div>

        </>

    );
};

export default MeetingCard;