
import React, {useEffect, useState} from 'react'
import { useVideoConfig, AbsoluteFill, Img, interpolate, useCurrentFrame, Sequence, Audio } from 'remotion';
import { useMemo } from 'react';

function RemotionComposition({ videoData , setDurationInFrame }) {
     let captions = videoData?.captionJson;
      const {fps} = useVideoConfig();
      let imageList = videoData?.images;
      const frame = useCurrentFrame();
      const [totalFrames, setTotalFrames] = useState(10 * fps); // fallback: 10 seconds

      // Ensure captions is always an array
      if (captions && typeof captions === 'string') {
        try {
          captions = JSON.parse(captions);
        } catch {
          captions = [];
        }
      }
      if (!Array.isArray(captions)) {
        captions = [];
      }

      // Support both new (array of objects) and old (array of strings) formats
      if (imageList && typeof imageList === 'string') {
        try {
          imageList = JSON.parse(imageList);
        } catch {
          imageList = [];
        }
      }
      if (Array.isArray(imageList) && typeof imageList[0] === 'string') {
        imageList = imageList.map(img => ({ image: img, sceneContent: '' }));
      }

      // Helper: simple string similarity (number of shared words)
      function textSimilarity(a, b) {
        if (!a || !b) return 0;
        const aWords = a.toLowerCase().split(/\W+/);
        const bWords = b.toLowerCase().split(/\W+/);
        return aWords.filter(word => bWords.includes(word)).length;
      }

      // For each caption, find the best-matching image by sceneContent
      const captionImageMap = useMemo(() => {
        if (!Array.isArray(captions) || !Array.isArray(imageList) || imageList.length === 0) return [];
        return captions.map((caption, idx) => {
          // Try to find best match by text similarity
          let bestIdx = 0;
          let bestScore = 0;
          imageList.forEach((img, i) => {
            const score = textSimilarity(img.sceneContent, caption.text);
            if (score > bestScore) {
              bestScore = score;
              bestIdx = i;
            }
          });
          // If no good match, fallback to order
          if (bestScore === 0) {
            bestIdx = Math.min(idx, imageList.length - 1);
          }
          return imageList[bestIdx].image;
        });
      }, [captions, imageList]);

      // Group by time: divide total duration into equal segments for each image
      const imageGroups = useMemo(() => {
        if (!Array.isArray(imageList) || imageList.length === 0) return [];
        const groups = [];
        const segmentDuration = totalFrames / imageList.length;
        for (let i = 0; i < imageList.length; i++) {
          const startFrame = Math.round(i * segmentDuration);
          const endFrame = i === imageList.length - 1 ? totalFrames : Math.round((i + 1) * segmentDuration);
          groups.push({
            image: imageList[i].image,
            startFrame,
            endFrame,
            duration: endFrame - startFrame
          });
        }
        return groups;
      }, [imageList, totalFrames]);

      useEffect(() => {
        // Only set state here, not during render
        let totalDuration = 10 * fps;
        if (Array.isArray(captions) && captions.length > 0) {
          const lastEnd = captions[captions.length - 1]?.end;
          if (typeof lastEnd === 'number' && !isNaN(lastEnd)) {
            totalDuration = lastEnd * fps;
          }
        }
        setTotalFrames(totalDuration);
        setDurationInFrame && setDurationInFrame(totalDuration);
      }, [videoData, fps]);
      
    // --- Professional Transitions ---
    // Ken Burns (Pan + Zoom)
    function panZoomEffect(localFrame, duration) {
      const scale = interpolate(localFrame, [0, duration], [1, 1.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      const pan = interpolate(localFrame, [0, duration], [0, -40], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      return { transform: `scale(${scale}) translateX(${pan}px)` };
    }
    // For each image group, show the image for the group's duration
    const crossfade = 8; // 8 frames for a quick, smooth transition
    
    const getCurrentCaption = () => {
      const currentTime = frame / 30;
      const currentCaption = captions.find((item) => currentTime >= item.start && currentTime <= item?.end);
      return currentCaption ? currentCaption.word : '';
    };
    
    // Get caption style class based on user selection
    const getCaptionStyleClass = () => {
      const captionStyle = videoData?.caption;
      switch (captionStyle) {
        case 'Youtuber':
          return 'text-yellow-400 text-3xl font-extrabold uppercase';
        case 'Superme':
          return 'text-white text-3xl font-bold italic drop-shadow-lg';
        case 'Neon':
          return 'text-green-500 text-3xl font-extrabold uppercase';
        case 'Glitch':
          return 'text-pink-500 text-3xl font-extrabold uppercase';
        case 'Fire':
          return 'text-red-500 text-3xl font-extrabold uppercase';
        default:
          return 'text-white text-2xl font-bold drop-shadow-lg'; // default style
      }
    };
    
    return (
      <div>
        <AbsoluteFill>
          {imageGroups.map((group, idx) => {
            const { image, startFrame, endFrame, duration } = group;
            let opacity = 1;
            if (frame >= startFrame - crossfade && frame < startFrame) {
              opacity = interpolate(frame, [startFrame - crossfade, startFrame], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            } else if (frame >= endFrame - crossfade && frame < endFrame) {
              opacity = interpolate(frame, [endFrame - crossfade, endFrame], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            } else if (frame < startFrame || frame >= endFrame) {
              opacity = 0;
            }
            const localFrame = frame - startFrame;
            const extraStyle = panZoomEffect(localFrame, duration);
            return (
              <Sequence key={idx} from={startFrame} durationInFrames={duration}>
                <AbsoluteFill>
                  <Img
                    src={image}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity,
                      transition: 'opacity 0.25s linear, transform 0.5s linear',
                      ...extraStyle
                    }}
                  />
                </AbsoluteFill>
              </Sequence>
            );
          })}
          {typeof videoData?.audioUrl === 'string' && videoData.audioUrl && (
            <Audio src={videoData.audioUrl} />
          )}
        </AbsoluteFill>
        <AbsoluteFill>
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center">
            <h2 className={getCaptionStyleClass()}>
              {getCurrentCaption()}
            </h2>
          </div>
        </AbsoluteFill>
      </div>
    )
}

export default RemotionComposition
