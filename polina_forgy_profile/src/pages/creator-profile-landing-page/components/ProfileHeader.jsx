import React, { useState, useEffect } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import { formatFollowerCount } from '../../../utils/followerCounter';

const ProfileHeader = ({ 
  profileImage, 
  username, 
  followerCount, 
  isVerified = true,
  instagramLink 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleInstagramClick = () => {
    if (instagramLink) {
      window.open(instagramLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-gradient-to-b from-card/50 to-background backdrop-blur-sm border-b border-border/30 py-8 px-4 relative">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-4 left-8 w-2 h-2 bg-primary rounded-full animate-ping" />
        <div className="absolute top-12 right-12 w-1 h-1 bg-accent rounded-full animate-pulse" />
        <div className="absolute bottom-8 left-16 w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
      </div>
      
      <div className="max-w-md mx-auto text-center relative z-10">
        {/* Enhanced Profile Image with animation */}
        <div className={`relative inline-block mb-6 transform transition-all duration-700 ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <div className="relative">
            {/* Animated gradient ring */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full opacity-75 blur-sm animate-pulse" />
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/60 via-accent/60 to-primary/60 rounded-full animate-spin-slow" />
            
            <Image
              src={profileImage}
              alt={`${username} profile`}
              className="relative w-28 h-28 rounded-full object-cover shadow-floating border-4 border-background hover:scale-105 transition-premium"
            />
            
            {/* Enhanced verification badge */}
            {isVerified && (
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-accent to-primary rounded-full p-2.5 shadow-floating border-2 border-background animate-bounce">
                <Icon 
                  name="Check" 
                  size={18} 
                  color="white" 
                  strokeWidth={3}
                />
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Username with animation */}
        <div className={`flex items-center justify-center space-x-2 mb-3 transform transition-all duration-700 delay-100 ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <h1 className="font-heading font-bold text-foreground text-2xl bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
            @{username}
          </h1>
          {isVerified && (
            <div className="relative">
              <Icon 
                name="BadgeCheck" 
                size={24} 
                color="var(--color-accent)" 
                className="drop-shadow-sm"
              />
              <div className="absolute inset-0 bg-accent/20 rounded-full animate-ping" />
            </div>
          )}
        </div>

        {/* Enhanced Follower Count */}
        <div className={`mb-6 transform transition-all duration-700 delay-200 ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-muted/80 to-secondary/80 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50">
            <Icon name="Users" size={16} color="var(--color-primary)" />
            <p className="font-data text-primary font-semibold text-sm">
              {formatFollowerCount(followerCount)} followers
            </p>
          </div>
        </div>

        {/* Enhanced Instagram Link */}
        {instagramLink && (
          <div className={`transform transition-all duration-700 delay-300 ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}>
            <button
              onClick={handleInstagramClick}
              className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-6 py-3 rounded-full hover:shadow-floating transition-premium font-medium text-sm overflow-hidden"
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-premium" />
              
              <Icon name="Instagram" size={18} color="white" className="relative z-10" />
              <span className="relative z-10">Follow on Instagram</span>
              
              {/* Shine effect */}
              <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;