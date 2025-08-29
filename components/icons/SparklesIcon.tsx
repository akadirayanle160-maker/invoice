
import React from 'react';

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 019.75 22.5a.75.75 0 01-.75-.75v-7.19c0-1.06.32-2.083.872-2.938z"
      clipRule="evenodd"
    />
    <path
      d="M13.21 7.584A6.75 6.75 0 006.75 1a.75.75 0 00-.75.75v7.19c0 1.06-.32 2.083-.872 2.938C1.883 15.445 0 19.945 0 25.001a.75.75 0 00.75.75c5.056 0 9.555-2.383 12.436-6.084A6.75 6.75 0 0013.21 7.584z"
      transform="translate(-1.5 -1.5)"
    />
  </svg>
);
