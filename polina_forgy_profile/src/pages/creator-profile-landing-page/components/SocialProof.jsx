import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SocialProof = ({ 
  ranking = "Top 1%", 
  message = "Join the exclusive club",
  className = "" 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animateIcons, setAnimateIcons] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setTimeout(() => setAnimateIcons(true), 500);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`bg-gradient-to-r from-secondary/30 via-secondary/50 to-secondary/30 py-8 px-4 relative ${className}`}>
      {/* Enhanced background decorations */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent" />
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-gradient-to-l from-accent/10 to-primary/10 rounded-full blur-2xl animate-pulse delay-1000" />
      
      <div className="max-w-md mx-auto relative z-10">
        <div className={`transform transition-all duration-700 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          {/* Enhanced social proof card */}
          <div className="relative group">
            {/* Animated gradient background */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl blur-sm opacity-60 group-hover:opacity-100 transition-all duration-300 animate-pulse" />
            
            <div className="relative bg-gradient-to-br from-card/95 to-card/80 backdrop-blur-sm rounded-2xl p-6 shadow-floating border border-border/50">
              <div className="flex items-center justify-center space-x-4">
                {/* Left icon with enhanced animation */}
                <div className={`bg-gradient-to-r from-accent/20 to-primary/20 rounded-full p-3 transform transition-all duration-500 ${
                  animateIcons ? 'rotate-12 scale-110' : ''
                }`}>
                  <Icon 
                    name="Flame" 
                    size={24} 
                    color="var(--color-accent)" 
                    strokeWidth={2}
                    className="drop-shadow-sm"
                  />
                </div>
                
                {/* Enhanced content */}
                <div className="text-center flex-1">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <div className="w-2 h-2 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse" />
                    <p className="font-heading font-bold text-foreground text-lg bg-gradient-to-r from-primary to-accent bg-clip-text">
                      🔥 {ranking} creator
                    </p>
                    <div className="w-2 h-2 bg-gradient-to-r from-accent to-primary rounded-full animate-pulse delay-500" />
                  </div>
                  <p className="font-caption text-muted-foreground text-sm">
                    {message}
                  </p>
                  
                  {/* Additional stats */}
                  <div className="flex justify-center items-center space-x-4 mt-3 text-xs text-muted-foreground/80">
                    <div className="flex items-center space-x-1">
                      <Icon name="TrendingUp" size={12} color="var(--color-success)" />
                      <span>Rising Star</span>
                    </div>
                    <div className="w-px h-3 bg-border" />
                    <div className="flex items-center space-x-1">
                      <Icon name="Award" size={12} color="var(--color-primary)" />
                      <span>Premium Creator</span>
                    </div>
                  </div>
                </div>
                
                {/* Right icon with enhanced animation */}
                <div className={`bg-gradient-to-r from-primary/20 to-accent/20 rounded-full p-3 transform transition-all duration-500 delay-200 ${
                  animateIcons ? '-rotate-12 scale-110' : ''
                }`}>
                  <Icon 
                    name="Crown" 
                    size={24} 
                    color="var(--color-primary)" 
                    strokeWidth={2}
                    className="drop-shadow-sm"
                  />
                </div>
              </div>
              
              {/* Bottom decoration */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
                <div className="w-8 h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProof;