import React from 'react';

const FooterLegal = ({ className = "" }) => {
  const legalLinks = [
    {
      label: "Terms of Service",
      url: "/terms",
      target: "_blank"
    },
    {
      label: "Privacy Policy", 
      url: "/privacy",
      target: "_blank"
    },
    {
      label: "Refund Policy",
      url: "/refunds", 
      target: "_blank"
    },
    {
      label: "Content Policy",
      url: "/content-policy",
      target: "_blank"
    },
    {
      label: "Support",
      url: "/support",
      target: "_blank"
    }
  ];

  const currentYear = new Date()?.getFullYear();

  return (
    <footer className={`bg-background border-t border-border py-8 px-4 ${className}`}>
      <div className="max-w-md mx-auto">
        {/* Legal Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6">
          {legalLinks?.map((link, index) => (
            <a
              key={index}
              href={link?.url}
              target={link?.target}
              rel={link?.target === "_blank" ? "noopener noreferrer" : undefined}
              className="font-caption text-muted-foreground text-sm hover:text-foreground transition-premium"
            >
              {link?.label}
            </a>
          ))}
        </div>

        {/* Age Verification Notice */}
        <div className="text-center mb-4">
          <p className="font-caption text-muted-foreground text-xs leading-relaxed">
            By accessing this content, you confirm that you are 18+ years old and agree to our terms of service.
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="font-caption text-muted-foreground text-xs">
            © {currentYear} Polina Forgy. All rights reserved.
          </p>
        </div>

        {/* Discrete Platform Notice */}
        <div className="text-center mt-3">
          <p className="font-caption text-muted-foreground text-xs opacity-60">
            Secure & Private Platform
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterLegal;