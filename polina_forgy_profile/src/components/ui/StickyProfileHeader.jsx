import React, { useState, useEffect } from 'react';
import Image from '../AppImage';
import Icon from '../AppIcon';

const StickyProfileHeader = ({ 
  profileImage, 
  username, 
  followerCount, 
  isVerified = false,
  className = "" 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const formatFollowerCount = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000)?.toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000)?.toFixed(1)}K`;
    }
    return count?.toString();
  };

  return (
    <header 
      className={`sticky top-0 z-100 bg-background/95 glassmorphism border-b border-border transition-premium ${
        isScrolled ? 'shadow-premium' : ''
      } ${className}`}
    >
      <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto">
        {/* Profile Section */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Image
              src={profileImage}
              alt={`${username} profile`}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20"
            />
            {isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-accent rounded-full p-1">
                <Icon 
                  name="Check" 
                  size={12} 
                  color="white" 
                  strokeWidth={3}
                />
              </div>
            )}
          </div>
          
          <div className="flex flex-col">
            <div className="flex items-center space-x-1">
              <h1 className="font-heading font-semibold text-foreground text-sm">
                @{username}
              </h1>
              {isVerified && (
                <Icon 
                  name="BadgeCheck" 
                  size={16} 
                  color="var(--color-accent)" 
                />
              )}
            </div>
            <p className="font-data text-xs text-muted-foreground">
              {formatFollowerCount(followerCount)} followers
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button 
            className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-premium scale-hover"
            onClick={() => {/* Share functionality */}}
          >
            <Icon 
              name="Share" 
              size={18} 
              color="var(--color-foreground)" 
            />
          </button>
          
          <button 
            className="p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-premium scale-hover"
            onClick={() => {/* More options */}}
          >
            <Icon 
              name="MoreHorizontal" 
              size={18} 
              color="var(--color-foreground)" 
            />
          </button>
        </div>
      </div>
    </header>
  );
};

export default StickyProfileHeader;