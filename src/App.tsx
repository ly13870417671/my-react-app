import React from 'react';
import Header from './components/Header/Header';
import MeetingItem from './components/MeetingItem/MeetingItem';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <div className='main'>  
        <Header />
        <MeetingItem />
        </div>
    </div>
  );
};

export default App;