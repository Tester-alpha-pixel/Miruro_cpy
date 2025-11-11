import React from 'react';

const VideoPlayer = ({ src }) => {
  return (
    <div>
      <video controls src={src} style={{ width: '100%' }}>
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;
