#!/usr/bin/env node
/**
 * Compress hero video to under 2MB
 * Uses fluent-ffmpeg with ffmpeg-static
 */

import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';
import ffprobeStatic from '@ffprobe-installer/ffprobe';
import fs from 'fs';
import path from 'path';

ffmpeg.setFfmpegPath(ffmpegStatic);
ffmpeg.setFfprobePath(ffprobeStatic.path);

const inputPath = path.resolve('public/media/hero/hero-campus-event.mp4');
const outputPath = path.resolve('public/media/hero/hero-campus-event-compressed.mp4');
const posterPath = path.resolve('public/media/hero/hero-campus-morning.jpg');

if (!fs.existsSync(inputPath)) {
  console.error('Input video not found:', inputPath);
  process.exit(1);
}

const inputStats = fs.statSync(inputPath);
const inputSizeMB = (inputStats.size / (1024 * 1024)).toFixed(2);
console.log(`Input video: ${inputSizeMB} MB`);

const targetSizeMB = 1.9; // Target slightly under 2MB
const targetSizeBytes = targetSizeMB * 1024 * 1024;

// Get video duration first to calculate bitrate
ffmpeg.ffprobe(inputPath, (err, metadata) => {
  if (err) {
    console.error('Error probing video:', err);
    process.exit(1);
  }

  const fullDuration = metadata.format.duration;
  console.log(`Full duration: ${fullDuration.toFixed(2)} seconds`);

  // Trim to first 20 seconds for hero video loop
  const targetDuration = Math.min(20, fullDuration);
  console.log(`Trimming to ${targetDuration} seconds for hero loop`);

  // Calculate target bitrate for trimmed duration
  const audioBitrate = 64 * 1000;
  const targetTotalBitrate = (targetSizeBytes * 8) / targetDuration;
  const targetVideoBitrate = Math.max(Math.floor(targetTotalBitrate - audioBitrate), 300 * 1000); // Minimum 300kbps

  console.log(`Target total bitrate: ${(targetTotalBitrate / 1000).toFixed(0)} kbps`);
  console.log(`Target video bitrate: ${(targetVideoBitrate / 1000).toFixed(0)} kbps`);

  // Get video resolution
  const videoStream = metadata.streams.find(s => s.codec_type === 'video');
  const width = videoStream?.width || 1920;
  const height = videoStream?.height || 1080;
  console.log(`Resolution: ${width}x${height}`);

  // Scale down to max 640px width for hero video
  const maxWidth = 640;
  let scaleFilter = '';
  if (width > maxWidth) {
    scaleFilter = `scale=${maxWidth}:-2`;
    console.log(`Scaling to max width ${maxWidth}px`);
  } else {
    scaleFilter = `scale=${width}:${height}`;
  }

  console.log('Starting compression...');

  let command = ffmpeg(inputPath)
    .inputOptions([
      `-t ${targetDuration}`, // Trim to target duration
    ])
    .outputOptions([
      '-c:v libx264',
      '-preset slow',
      `-b:v ${targetVideoBitrate}`,
      `-maxrate:v ${targetVideoBitrate}`,
      `-bufsize:v ${targetVideoBitrate * 2}`,
      '-r 20', // 20fps for smooth playback
      '-c:a aac',
      '-b:a 64k',
      '-movflags +faststart',
    ]);

  command = command.videoFilters(`${scaleFilter},setsar=1`);

  command
    .output(outputPath)
    .on('start', (cmd) => {
      console.log('FFmpeg command:', cmd);
    })
    .on('progress', (progress) => {
      if (progress.percent) {
        process.stdout.write(`\rProgress: ${progress.percent.toFixed(1)}%`);
      }
    })
    .on('end', () => {
      console.log('\nCompression complete!');
      const outputStats = fs.statSync(outputPath);
      const outputSizeMB = (outputStats.size / (1024 * 1024)).toFixed(2);
      console.log(`Output video: ${outputSizeMB} MB`);

      if (outputStats.size > 2 * 1024 * 1024) {
        console.warn('WARNING: Output still exceeds 2MB');
      } else {
        console.log('SUCCESS: Output is under 2MB');
        // Replace original with compressed version
        fs.copyFileSync(outputPath, inputPath);
        fs.unlinkSync(outputPath);
        console.log('Original video replaced with compressed version');
      }
    })
    .on('error', (err) => {
      console.error('Compression error:', err.message);
      process.exit(1);
    })
    .run();
});