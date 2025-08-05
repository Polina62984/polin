import React, { useState, useEffect } from 'react';

const BioSection = ({ bio, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`bg-gradient-to-r from-background via-card/30 to-background py-8 px-4 relative ${className}`}>
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-md mx-auto text-center relative">
        {/* Background glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-2xl blur-xl" />
        
        <div className={`relative z-10 transform transition-all duration-700 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}>
          {/* Bio text with enhanced styling */}
          <div className="bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-premium">
            <p className="font-body text-foreground text-lg leading-relaxed relative">
              {/* Quote marks decoration */}
              <span className="absolute -top-2 -left-2 text-primary/30 text-4xl font-serif">"</span>
              <span className="relative z-10">{bio}</span>
              <span className="absolute -bottom-4 -right-2 text-primary/30 text-4xl font-serif">"</span>
            </p>
            
            {/* Subtle bottom accent */}
            <div className="mt-4 flex justify-center">
              <div className="w-12 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BioSection;