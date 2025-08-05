import React, { useState } from 'react';
import Button from '../../../components/ui/Button';

const SubscriptionCTA = ({ 
  price = "$9.99", 
  period = "month",
  onSubscribe,
  className = "",
  isPrimary = false
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className={`bg-gradient-to-r from-background via-secondary/10 to-background py-10 px-4 relative ${className}`}>
      {/* Enhanced background decorations for primary CTA */}
      {isPrimary && (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </>
      )}
      
      <div className="max-w-md mx-auto relative z-10">
        {/* Value proposition badges for primary CTA */}
        {isPrimary && (
          <div className="flex justify-center space-x-2 mb-6">
            <div className="bg-gradient-to-r from-success/20 to-success/10 border border-success/30 rounded-full px-3 py-1">
              <span className="text-success font-caption text-xs font-medium">✨ Instant Access</span>
            </div>
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-full px-3 py-1">
              <span className="text-primary font-caption text-xs font-medium">🔥 Exclusive Content</span>
            </div>
          </div>
        )}

        {/* Enhanced CTA Button */}
        <div 
          className="relative group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Animated background glow */}
          <div className={`absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary rounded-xl blur-sm transition-all duration-300 ${
            isHovered ? 'opacity-75 scale-105' : 'opacity-50'
          }`} />
          
          <Button
            variant="default"
            size="xl"
            fullWidth
            iconName="Heart"
            iconPosition="left"
            iconSize={22}
            onClick={onSubscribe}
            className={`relative bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-heading font-bold text-lg py-5 shadow-floating transition-all duration-300 group-hover:scale-[1.02] ${
              isPrimary ? 'text-xl py-6' : ''
            }`}
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <span>💖 Subscribe for {price}/{period}</span>
              {isPrimary && <span className="text-white/90">to unlock all content</span>}
            </span>
            
            {/* Animated shine effect */}
            <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </Button>
        </div>
        
        {/* Enhanced benefit text */}
        <div className="text-center mt-4">
          <p className="text-muted-foreground text-sm font-caption mb-2">
            Cancel anytime • Secure payment • Instant access
          </p>
          
          {isPrimary && (
            <div className="flex justify-center items-center space-x-4 text-xs text-muted-foreground/80">
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span>SSL Encrypted</span>
              </div>
              <div className="w-px h-3 bg-border" />
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span>24/7 Support</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionCTA;