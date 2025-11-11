import React from 'react';
import VideoPlayer from './VideoPlayer';
import CommentsSection from './CommentsSection';

const StreamingPage = () => {
  return (
    <main>
      <h1>Streaming Page</h1>
      <VideoPlayer src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" />
      <CommentsSection />
    </main>
  );
};

export default StreamingPage;
