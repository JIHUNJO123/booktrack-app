import React from 'react';
import PropTypes from 'prop-types';

function ProgressBar({ progress, totalPages }) {
  const progressPercentage = totalPages > 0 ? (progress / totalPages) * 100 : 0;
  
  return (
    <div className="progress-container">
      <div className="progress-label">
        Progress: {progress} / {totalPages} pages ({Math.round(progressPercentage)}%)
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
}

ProgressBar.propTypes = {
  progress: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
};

export default ProgressBar;
