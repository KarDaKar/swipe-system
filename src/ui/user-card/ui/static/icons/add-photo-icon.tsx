import React from 'react';

export const AddPhotoIcon = ({ color, stroke }) => {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <g opacity="0.5" clipPath="url(#clip0_415_886)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M1.77777 16.2778V9.61111C1.77777 9.02174 2.0119 8.45651 2.42864 8.03976C2.84539 7.62302 3.41062 7.38889 3.99999 7.38889H6.22222L8.53222 5.16667H12.8878L15.0211 7.38889H17.3333C17.9227 7.38889 18.4879 7.62302 18.9047 8.03976C19.3214 8.45651 19.5555 9.02174 19.5555 9.61111V16.2778C19.5555 16.8671 19.3214 17.4324 18.9047 17.8491C18.4879 18.2659 17.9227 18.5 17.3333 18.5H3.99999C3.41062 18.5 2.84539 18.2659 2.42864 17.8491C2.0119 17.4324 1.77777 16.8671 1.77777 16.2778Z"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M14 12.9444C14 12.0604 13.6488 11.2125 13.0237 10.5874C12.3985 9.9623 11.5507 9.61111 10.6666 9.61111C9.78259 9.61111 8.93474 9.9623 8.30962 10.5874C7.6845 11.2125 7.33331 12.0604 7.33331 12.9444C7.33331 13.8285 7.6845 14.6763 8.30962 15.3015C8.93474 15.9266 9.78259 16.2778 10.6666 16.2778C11.5507 16.2778 12.3985 15.9266 13.0237 15.3015C13.6488 14.6763 14 13.8285 14 12.9444Z"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19.5333" cy="18.6" r="5.1" fill={color} stroke={color} />
        <path
          d="M19.5333 20.7V16.5M17.4333 18.6H21.6333"
          stroke={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_415_886">
          <rect width="26" height="26" />
        </clipPath>
      </defs>
    </svg>
  );
};
