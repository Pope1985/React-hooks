import React from 'react';
import '../styles/Filter.css';

const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) => {
  return (
    <div className="filter-container">
      <div className="filter-group">
        <label htmlFor="title-filter" className="filter-label">
          Search by Title:
        </label>
        <input
          id="title-filter"
          type="text"
          placeholder="Enter movie title..."
          value={titleFilter}
          onChange={(e) => onTitleChange(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="rating-filter" className="filter-label">
          Filter by Rating:
        </label>
        <select
          id="rating-filter"
          value={ratingFilter}
          onChange={(e) => onRatingChange(e.target.value)}
          className="filter-select"
        >
          <option value="">All Ratings</option>
          <option value="9">9+ Stars</option>
          <option value="8">8+ Stars</option>
          <option value="7">7+ Stars</option>
          <option value="6">6+ Stars</option>
          <option value="5">5+ Stars</option>
        </select>
      </div>
    </div>
  );
};

export default Filter;
