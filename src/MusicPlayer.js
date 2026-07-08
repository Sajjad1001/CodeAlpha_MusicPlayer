import React, { useState, useRef } from 'react';
import './MusicPlayer.css';
import song1 from './songs/song1.mp3'
import song2 from './songs/song2.mp3'
import song3 from './songs/song3.mp3'
import song4 from './songs/song4.mp3'

const songs = [
  {
    title: 'The Gangsters Mashup',
    artist: 'Sajjad Ahmad Artist',
    src: song1
  },
  {
    title: 'Sidhu Moosewale',
    artist: 'Sajjad Ahmad Artist',
    src: song2 },
  {
    title: 'Song Three',
    artist: 'Sajjad Ahmad Artist',
    src: song3
  },
    {
    title: 'LAAL PARI',
    artist: 'Sajjad Ahmad Artist',
    src: song4
  }
];

export default function MusicPlayer() {
  const audioRef = useRef(null); // audio element ko control karne ke liye
  const [currentIndex, setCurrentIndex] = useState(0); // konsa gaana chal raha hai
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const currentSong = songs[currentIndex];

  // Play/Pause button
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Next song
  const playNext = () => {
    setCurrentIndex((currentIndex + 1) % songs.length);
    setIsPlaying(true);
    setTimeout(() => audioRef.current.play(), 100);
  };

  // Previous song
  const playPrev = () => {
    setCurrentIndex((currentIndex - 1 + songs.length) % songs.length);
    setIsPlaying(true);
    setTimeout(() => audioRef.current.play(), 100);
  };

  // Jab gaana chalte hue time update ho
  const handleTimeUpdate = () => {
    setProgress(audioRef.current.currentTime);
  };

  // Jab gaana load ho jaye (uski total duration pata chal jaye)
  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  // Progress bar ko drag karke seek karna
  const handleSeek = (e) => {
    audioRef.current.currentTime = e.target.value;
    setProgress(e.target.value);
  };

  // Volume control
  const handleVolumeChange = (e) => {
    audioRef.current.volume = e.target.value;
    setVolume(e.target.value);
  };

  // Time ko minute:second format mein dikhana
  const formatTime = (time) => {
    if (!time) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="music-player">
      <h2>{currentSong.title}</h2>
      <p>{currentSong.artist}</p>

      <audio
        ref={audioRef}
        src={currentSong.src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={playNext}
      />

      <div className="progress-section">
        <span>{formatTime(progress)}</span>
        <input
          type="range"
          min="0"
          max={duration}
          value={progress}
          onChange={handleSeek}
        />
        <span>{formatTime(duration)}</span>
      </div>

      <div className="controls">
        <button onClick={playPrev}>⏮</button>
        <button onClick={togglePlay}>{isPlaying ? '⏸' : '▶'}</button>
        <button onClick={playNext}>⏭</button>
      </div>

      <div className="volume-section">
        <span>🔊</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
        />
      </div>
    </div>
  );
}