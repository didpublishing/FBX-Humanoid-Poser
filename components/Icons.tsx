
import React from 'react';

export const UploadIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

export const DownloadIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const ResetIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21.5 2v6h-6" />
    <path d="M2.5 22v-6h6" />
    <path d="M22 11.5A10 10 0 0 0 3.5 12.5" />
    <path d="M2 12.5a10 10 0 0 0 18.5-1" />
  </svg>
);

export const ChevronUpIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="18 15 12 9 6 15" />
    </svg>
);

export const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
);

export const WireframeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M21 8.32v7.36c0 1.05-.53 2-1.34 2.55l-6.33 4.22a2.43 2.43 0 0 1-2.66 0l-6.33-4.22C3.53 17.68 3 16.73 3 15.68V8.32c0-1.05.53-2 1.34-2.55l6.33-4.22a2.43 2.43 0 0 1 2.66 0l6.33 4.22c.81.55 1.34 1.5 1.34 2.55z"/>
        <path d="M12 22.5V12M12 12L3.5 7M12 12l8.5-5M3.5 7l8.5 5.01V22.5M20.5 7l-8.5 5"/>
    </svg>
);

export const SkeletonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M17 16.5c-1.5 0-3-1-3-3.5s1.5-3.5 3-3.5 3 1 3 3.5-1.5 3.5-3 3.5z"/>
        <path d="M7 16.5c-1.5 0-3-1-3-3.5s1.5-3.5 3-3.5 3 1 3 3.5-1.5 3.5-3 3.5z"/>
        <path d="M12 13V2"/>
        <path d="M12 13h-2a2 2 0 0 0-2 2v5h8v-5a2 2 0 0 0-2-2h-2z"/>
        <path d="M12 2v2"/>
        <path d="m14 4-2 2-2-2"/>
    </svg>
);