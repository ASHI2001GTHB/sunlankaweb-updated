import React, { useEffect, useState } from 'react';

const NewsFeed = ({ language }) => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch('/api/newsfeed')
      .then((res) => res.json())
      .then((data) => setImages(data));
  }, []);

  return (
    <div className="container">
      <h1>{language === 'EN' ? 'News Feed' : 'ニュースフィード'}</h1>
      <div className="row">
        {images.map((img, idx) => (
          <div className="col-md-4" key={idx}>
            <img src={img.url} alt={`News ${idx + 1}`} className="img-fluid" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsFeed;
