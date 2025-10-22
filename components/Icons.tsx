
import React from 'react';

export const LogoIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-12 h-12 text-azure-radiance ${className}`}>
        <path d="M16.126 13.213a6.836 6.836 0 0 1-3.693 5.488 6.836 6.836 0 0 1-8.12-2.164 6.836 6.836 0 0 1 2.163-8.12 6.836 6.836 0 0 1 5.488-3.693A6.88 6.88 0 0 1 12 4.5a6.88 6.88 0 0 1 .126 1.374A6.836 6.836 0 0 1 16.126 13.213ZM18 1.5a.75.75 0 0 0-.75.75v2.511a8.337 8.337 0 0 0-2.015.822l-1.55-1.55a.75.75 0 0 0-1.06 1.06l1.55 1.55a8.337 8.337 0 0 0-1.644 1.644l-1.55-1.55a.75.75 0 0 0-1.06 1.06l1.55 1.55a8.337 8.337 0 0 0-.822 2.015H7.75a.75.75 0 0 0-.75.75v1.5c0 .414.336.75.75.75h2.511a8.337 8.337 0 0 0 .822 2.015l-1.55 1.55a.75.75 0 1 0 1.06 1.06l1.55-1.55a8.337 8.337 0 0 0 1.644 1.644l-1.55 1.55a.75.75 0 1 0 1.06 1.06l1.55-1.55c.613.39 1.29.678 2.015.822v2.51a.75.75 0 0 0 1.5 0v-2.51a8.337 8.337 0 0 0 2.015-.822l1.55 1.55a.75.75 0 1 0 1.06-1.06l-1.55-1.55a8.337 8.337 0 0 0 1.644-1.644l1.55 1.55a.75.75 0 1 0 1.06-1.06l-1.55-1.55a8.337 8.337 0 0 0 .822-2.015h2.51a.75.75 0 0 0 .75-.75v-1.5a.75.75 0 0 0-.75-.75h-2.51a8.337 8.337 0 0 0-.822-2.015l1.55-1.55a.75.75 0 1 0-1.06-1.06l-1.55 1.55a8.337 8.337 0 0 0-1.644-1.644l1.55-1.55a.75.75 0 0 0-1.06-1.06l-1.55 1.55A8.337 8.337 0 0 0 18.75 4.76V2.25A.75.75 0 0 0 18 1.5Z" />
    </svg>
);

export const CarIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-6 h-6 ${className}`}>
        <path fillRule="evenodd" d="M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-15Zm4.125 3a.75.75 0 0 0 0 1.5h6.75a.75.75 0 0 0 0-1.5h-6.75Zm-.75 3.75a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-7.5a.75.75 0 0 1-.75-.75v-.75ZM6 15a.75.75 0 0 0 0 1.5h12a.75.75 0 0 0 0-1.5H6Z" clipRule="evenodd" />
    </svg>
);


export const LocationMarkerIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-5 h-5 ${className}`}>
        <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 005.169-4.4c1.58-2.153 2.552-4.838 2.552-7.843 0-5.623-4.56-10.183-10.183-10.183S1.333 4.456 1.333 10.08c0 3.006.972 5.69 2.552 7.843a16.975 16.975 0 005.169 4.4l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041Z" clipRule="evenodd" />
    </svg>
);


export const ClockIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${className}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const RouteIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${className}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
);

const ShieldIcon: React.FC<{className?: string, children: React.ReactNode}> = ({ className, children }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 ${className}`}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
        {children}
    </svg>
);

export const ShieldCheckIcon: React.FC<{className?: string}> = ({ className }) => (
  <ShieldIcon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75" /></ShieldIcon>
);

export const ShieldExclamationIcon: React.FC<{className?: string}> = ({ className }) => (
  <ShieldIcon className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></ShieldIcon>
);

export const ShieldAlertIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-6 h-6 ${className}`}>
        <path fillRule="evenodd" d="M11.986 2.52a1.5 1.5 0 011.028.455l7.07 7.072a1.5 1.5 0 01.455 1.028v5.85a1.5 1.5 0 01-.455 1.028l-7.07 7.072a1.5 1.5 0 01-1.028.455h-5.85a1.5 1.5 0 01-1.028-.455L.456 16.924a1.5 1.5 0 01-.455-1.028v-5.85a1.5 1.5 0 01.455-1.028L7.526 2.975a1.5 1.5 0 011.028-.455h3.432zM12 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM10.875 6a1.125 1.125 0 112.25 0v6a1.125 1.125 0 11-2.25 0v-6z" clipRule="evenodd" />
    </svg>
);
