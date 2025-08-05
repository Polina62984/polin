import React, { useState } from 'react';
import Image from '../AppImage';
import Icon from '../AppIcon';

const GalleryGrid = ({ 
  images = [], 
  lockedCount = 0,
  onImageClick,
  onSubscribeClick,
  className = "" 
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleImageClick = (image, index) => {
    if (image?.isLocked) {
      onSubscribeClick?.();
    } else {
      onImageClick?.(image, index);
    }
  };

  const renderLockOverlay = (isHovered) => (
    <div className={`absolute inset-0 bg-black/60 glassmorphism flex items-center justify-center transition-premium ${
      isHovered ? 'bg-black/70' : ''
    }`}>
      <div className="text-center">
        <div className="bg-primary/20 rounded-full p-3 mb-2 mx-auto w-fit">
          <Icon 
            name="Lock" 
            size={24} 
            color="white" 
            strokeWidth={2}
          />
        </div>
        <p className="text-white font-caption text-xs font-medium">
          Subscribe to unlock
        </p>
      </div>
    </div>
  );

  const renderPlayOverlay = () => (
    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-premium">
      <div className="bg-white/20 glassmorphism rounded-full p-3">
        <Icon 
          name="Play" 
          size={20} 
          color="white" 
          strokeWidth={2}
        />
      </div>
    </div>
  );

  return (
    <div className={`w-full ${className}`}>
      {/* Gallery Header */}
      <div className="flex items-center justify-between mb-4 px-4">
        <div>
          <h2 className="font-heading font-semibold text-foreground text-lg">
            Gallery
          </h2>
          <p className="font-caption text-muted-foreground text-sm">
            {images?.length} photos & videos
          </p>
        </div>
        
        {lockedCount > 0 && (
          <div className="flex items-center space-x-1 bg-secondary rounded-full px-3 py-1">
            <Icon 
              name="Lock" 
              size={14} 
              color="var(--color-primary)" 
            />
            <span className="font-data text-xs text-primary font-medium">
              {lockedCount} locked
            </span>
          </div>
        )}
      </div>
      {/* Gallery Grid */}
      <div className="grid grid-cols-3 gap-1 px-4 md:grid-cols-3 md:gap-2 lg:grid-cols-3 lg:gap-3">
        {images?.map((image, index) => (
          <div
            key={image?.id || index}
            className="relative aspect-square group cursor-pointer"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleImageClick(image, index)}
          >
            {/* Image */}
            <Image
              src={image?.src}
              alt={image?.alt || `Gallery image ${index + 1}`}
              className={`w-full h-full object-cover rounded-lg transition-premium ${
                image?.isLocked ? 'content-mask' : ''
              } ${hoveredIndex === index ? 'scale-105' : ''}`}
            />

            {/* Video Indicator */}
            {image?.type === 'video' && !image?.isLocked && (
              <div className="absolute top-2 right-2 bg-black/60 rounded-full p-1">
                <Icon 
                  name="Video" 
                  size={12} 
                  color="white" 
                />
              </div>
            )}

            {/* Duration for videos */}
            {image?.type === 'video' && image?.duration && !image?.isLocked && (
              <div className="absolute bottom-2 right-2 bg-black/80 rounded px-1.5 py-0.5">
                <span className="font-data text-white text-xs">
                  {image?.duration}
                </span>
              </div>
            )}

            {/* Lock Overlay */}
            {image?.isLocked && renderLockOverlay(hoveredIndex === index)}

            {/* Play Overlay for unlocked videos */}
            {image?.type === 'video' && !image?.isLocked && renderPlayOverlay()}

            {/* Hover Effect for unlocked content */}
            {!image?.isLocked && (
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-premium rounded-lg" />
            )}
          </div>
        ))}
      </div>
      {/* Load More Button */}
      {images?.length > 0 && (
        <div className="flex justify-center mt-6 px-4">
          <button 
            className="bg-secondary hover:bg-secondary/80 text-secondary-foreground font-caption font-medium px-6 py-2 rounded-full transition-premium scale-hover"
            onClick={() => {/* Load more functionality */}}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;