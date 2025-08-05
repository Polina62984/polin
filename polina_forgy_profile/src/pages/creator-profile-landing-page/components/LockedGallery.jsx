import React, { useState, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const LockedGallery = ({ 
  images = [], 
  onImageClick,
  onSubscribeClick,
  className = "" 
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [visibleImages, setVisibleImages] = useState(6);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleImageClick = (image, index) => {
    if (image?.isLocked) {
      onSubscribeClick?.();
    } else {
      onImageClick?.(image, index);
    }
  };

  const loadMore = () => {
    setVisibleImages(prev => Math.min(prev + 6, images?.length || 0));
  };

  const renderLockOverlay = (isHovered, index) => (
    <div className={`absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/80 glassmorphism flex items-center justify-center transition-all duration-300 ${
      isHovered ? 'bg-gradient-to-br from-black/80 via-black/70 to-black/90' : ''
    }`}>
      <div className="text-center transform transition-all duration-300 scale-90 group-hover:scale-100">
        <div className={`bg-gradient-to-r from-primary/30 to-accent/30 rounded-full p-4 mb-3 mx-auto w-fit shadow-floating backdrop-blur-sm border border-white/20 transition-all duration-300 ${
          isHovered ? 'scale-110 shadow-2xl' : ''
        }`}>
          <Icon 
            name="Lock" 
            size={isHovered ? 32 : 28} 
            color="white" 
            strokeWidth={2}
            className="transition-all duration-300"
          />
        </div>
        <p className="text-white font-caption text-xs font-medium mb-1">
          Subscribe to unlock
        </p>
        <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full mx-auto opacity-80" />
      </div>
    </div>
  );

  return (
    <div className={`bg-gradient-to-b from-background to-secondary/20 py-10 px-4 relative ${className}`}>
      {/* Section background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
      
      <div className="max-w-md mx-auto relative z-10">
        {/* Enhanced Gallery Header */}
        <div className={`text-center mb-8 transform transition-all duration-700 ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <div className="relative inline-block">
            <h2 className="font-heading font-bold text-foreground text-2xl mb-3 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text">
              Exclusive Content Gallery
            </h2>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full" />
          </div>
          
          <div className="mt-4 flex items-center justify-center space-x-2">
            <div className="bg-gradient-to-r from-muted to-secondary/80 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50">
              <p className="font-caption text-muted-foreground text-sm flex items-center space-x-2">
                <Icon name="Image" size={16} color="var(--color-primary)" />
                <span><span className="font-data text-primary font-semibold">{images?.length}</span> photos & videos waiting</span>
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Gallery Grid */}
        <div className="grid grid-cols-3 gap-3 md:gap-4">
          {images?.slice(0, visibleImages)?.map((image, index) => (
            <div
              key={image?.id || index}
              className={`relative aspect-square group cursor-pointer overflow-hidden rounded-xl transform transition-all duration-500 ${
                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => handleImageClick(image, index)}
            >
              {/* Enhanced image with multiple effects */}
              <div className="relative w-full h-full overflow-hidden rounded-xl">
                <Image
                  src={image?.src}
                  alt={image?.alt || `Gallery image ${index + 1}`}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    image?.isLocked ? 'filter blur-sm scale-110' : ''
                  } ${hoveredIndex === index ? 'scale-125' : 'scale-110'}`}
                />
                
                {/* Gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              {/* Video Indicator with enhanced styling */}
              {image?.type === 'video' && (
                <div className="absolute top-3 right-3 bg-gradient-to-r from-black/80 to-black/60 backdrop-blur-sm rounded-full p-2 border border-white/20">
                  <Icon 
                    name="Video" 
                    size={14} 
                    color="white" 
                  />
                </div>
              )}

              {/* Duration for videos with enhanced styling */}
              {image?.type === 'video' && image?.duration && (
                <div className="absolute bottom-3 right-3 bg-gradient-to-r from-black/90 to-black/70 backdrop-blur-sm rounded-lg px-2 py-1 border border-white/20">
                  <span className="font-data text-white text-xs font-medium">
                    {image?.duration}
                  </span>
                </div>
              )}

              {/* Enhanced Lock Overlay */}
              {image?.isLocked && renderLockOverlay(hoveredIndex === index, index)}

              {/* Enhanced Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl" />
              
              {/* Border highlight on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-xl transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Enhanced Load More Button */}
        {visibleImages < (images?.length || 0) && (
          <div className="text-center mt-8">
            <button
              onClick={loadMore}
              className="group relative inline-flex items-center space-x-2 bg-gradient-to-r from-card to-card/80 backdrop-blur-sm text-foreground px-6 py-3 rounded-full hover:shadow-floating transition-premium font-medium text-sm border border-border/50 hover:border-primary/30"
            >
              <Icon name="Plus" size={16} color="var(--color-primary)" />
              <span>Load More ({(images?.length || 0) - visibleImages} remaining)</span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-premium rounded-full" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LockedGallery;