import React, { useState } from 'react';
import { useVideosData } from '../../data/VideosData';
import './Videos.css';

const Videos = () => {
  const { videos, categories } = useVideosData();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [playingVideo, setPlayingVideo] = useState(null);

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory);

  const handleVideoClick = (videoId, e) => {
    e.preventDefault();
    setPlayingVideo(videoId);
  };

  return (
    <div className="videos-page">
      <section className="videos-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">סרטוני בישול</h2>
            <p className="section-subtitle">צפו איך אני מכין את המנות והמוצרים שלי</p>
          </div>

          {/* Category Filter */}
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              הכל
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Videos Grid */}
          <div className="videos-grid">
            {filteredVideos.map(video => (
              <div key={video.id} className="video-item">
                <div className="video-wrapper">
                  {playingVideo === video.id ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <>
                      <img 
                        src={video.thumbnail} 
                        alt={video.title} 
                        className="video-thumbnail"
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/600x337/D67E3B/FFFFFF?text=${encodeURIComponent(video.title)}`;
                        }}
                      />
                      <div 
                        className="video-play-button"
                        onClick={(e) => handleVideoClick(video.id, e)}
                      >
                        ▶
                      </div>
                    </>
                  )}
                </div>
                <div className="video-info">
                  <h3 className="video-title">{video.title}</h3>
                  <p className="video-description">{video.description}</p>
                  <span className="video-category">{video.categoryName}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Videos;
