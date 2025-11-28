import React, { useState } from 'react';
import '../styles/AddMovieForm.css';

const AddMovieForm = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 5,
    trailerLink: '',
  });

  const [showForm, setShowForm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'rating' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim() || !formData.description.trim() || !formData.posterURL.trim() || !formData.trailerLink.trim()) {
      alert('Please fill in all fields');
      return;
    }

    if (formData.rating < 0 || formData.rating > 10) {
      alert('Rating must be between 0 and 10');
      return;
    }

    onAddMovie(formData);

    // Reset form
    setFormData({
      title: '',
      description: '',
      posterURL: '',
      rating: 5,
      trailerLink: '',
    });
    setShowForm(false);
  };

  return (
    <div className="add-movie-container">
      <button
        className="toggle-form-btn"
        onClick={() => setShowForm(!showForm)}
      >
        {showForm ? '✕ Cancel' : '+ Add New Movie'}
      </button>

      {showForm && (
        <form className="add-movie-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Movie Title *</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="Enter movie title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              placeholder="Enter movie description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="posterURL">Poster URL *</label>
            <input
              id="posterURL"
              type="url"
              name="posterURL"
              placeholder="https://example.com/poster.jpg"
              value={formData.posterURL}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="trailerLink">Trailer Embed Link *</label>
            <input
              id="trailerLink"
              type="url"
              name="trailerLink"
              placeholder="https://www.youtube.com/embed/VIDEO_ID"
              value={formData.trailerLink}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (0-10)</label>
            <div className="rating-input-group">
              <input
                id="rating"
                type="number"
                name="rating"
                min="0"
                max="10"
                step="0.5"
                value={formData.rating}
                onChange={handleChange}
              />
              <span className="rating-display">⭐ {formData.rating}/10</span>
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Add Movie
          </button>
        </form>
      )}
    </div>
  );
};

export default AddMovieForm;
