import React from 'react';
import './Header.css';
import { SearchOutlined } from '@ant-design/icons';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-main">
          <h2 className="subtitle">我的座谈会(999)</h2>
        </div>
        <div className="header-actions">
          <div className="search-container">
            <button className="search-button">
            <SearchOutlined />
            </button>
            <input 
              type="text" 
              className="search-input" 
              placeholder="请输入关键词"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;