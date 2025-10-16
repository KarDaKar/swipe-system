export const LikeEffectIcon = ({ color }) => {
  return (
    <svg width="120" height="120" viewBox="0 0 24 24" fill="none">
      <path
        d="M16.44 3.1001C14.63 3.1001 13.01 3.98008 12 5.33008C10.99 3.98008 9.37 3.1001 7.56 3.1001C4.49 3.1001 2 5.60009 2 8.69009C2 9.88009 2.19 10.9801 2.52 12.0001C4.1 17.0001 8.97 19.9901 11.38 20.8101C11.72 20.9301 12.28 20.9301 12.62 20.8101C15.03 19.9901 19.9 17.0001 21.48 12.0001C21.81 10.9801 22 9.88009 22 8.69009C22 5.60009 19.51 3.1001 16.44 3.1001Z"
        fill={color}
      />
    </svg>
  );
};

export const LikeIcon = ({ color }) => {
  return (
    // <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    //   <path
    //     opacity="1"
    //     d="M16.884 2C14.893 2 13.111 2.96798 12 4.45298C10.889 2.96798 9.107 2 7.116 2C3.739 2 1 4.75 1 8.149C1 9.458 1.209 10.668 1.572 11.79C3.31 17.29 8.667 20.579 11.318 21.481C11.692 21.613 12.308 21.613 12.682 21.481C15.333 20.579 20.69 17.29 22.428 11.79C22.791 10.668 23 9.458 23 8.149C23 4.75 20.261 2 16.884 2Z"
    //     fill={color}
    //   />
    //   <path
    //     d="M15.552 5C14.104 5 12.808 5.70398 12 6.78398C11.192 5.70398 9.896 5 8.448 5C5.992 5 4 7 4 9.472C4 10.424 4.152 11.304 4.416 12.12C5.68 16.12 9.576 18.512 11.504 19.168C11.776 19.264 12.224 19.264 12.496 19.168C14.424 18.512 18.32 16.12 19.584 12.12C19.848 11.304 20 10.424 20 9.472C20 7 18.008 5 15.552 5Z"
    //     fill={color}
    //   />
    // </svg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none">
      <rect width="56" height="56" rx="28" fill="white" />
      <g filter="url(#filter0_ddi_167_2255)">
        <path
          d="M28.9162 42.6442C28.4138 42.8225 27.5862 42.8225 27.0838 42.6442C22.7982 41.1734 13.2222 35.0377 13.2222 24.6382C13.2222 20.0476 16.9019 16.3335 21.4387 16.3335C24.1282 16.3335 26.5075 17.6409 28 19.6613C29.4926 17.6409 31.8866 16.3335 34.5613 16.3335C39.0981 16.3335 42.7778 20.0476 42.7778 24.6382C42.7778 35.0377 33.2018 41.1734 28.9162 42.6442Z"
          fill="url(#paint0_linear_167_2255)"
        />
      </g>
      <defs>
        <filter
          id="filter0_ddi_167_2255"
          x="10.8889"
          y="15.5557"
          width="34.2222"
          height="31.111"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB">
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="0.777778" />
          <feGaussianBlur stdDeviation="0.777778" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_167_2255"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy="1.55556" />
          <feGaussianBlur stdDeviation="1.16667" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"
          />
          <feBlend
            mode="normal"
            in2="effect1_dropShadow_167_2255"
            result="effect2_dropShadow_167_2255"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect2_dropShadow_167_2255"
            result="shape"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="shape"
            result="effect3_innerShadow_167_2255"
          />
        </filter>
        <linearGradient
          id="paint0_linear_167_2255"
          x1="28"
          y1="16.3335"
          x2="28"
          y2="42.7779"
          gradientUnits="userSpaceOnUse">
          <stop stop-color="#FF749B" />
          <stop offset="1" stop-color="#E1567D" />
        </linearGradient>
      </defs>
    </svg>
  );
};
