export const ContactIcon = ({ color }) => {
  return (
    // <svg
    //   xmlns="http://www.w3.org/2000/svg"
    //   width="32"
    //   height="32"
    //   viewBox="0 0 32 32"
    //   fill="none">
    //   <path
    //     fill-rule="evenodd"
    //     clip-rule="evenodd"
    //     d="M25.514 5.47919C25.8091 5.34997 26.1321 5.3054 26.4493 5.35013C26.7666 5.39485 27.0666 5.52725 27.318 5.73351C27.5693 5.93979 27.763 6.2124 27.8787 6.52298C27.9946 6.83356 28.0282 7.17076 27.9763 7.49947L25.2681 24.5922C25.0053 26.241 23.2667 27.1865 21.8135 26.3653C20.5979 25.6782 18.7924 24.6196 17.1685 23.515C16.3564 22.9622 13.8692 21.1916 14.1748 19.9318C14.4375 18.8545 18.6168 14.8065 21.0051 12.3998C21.9424 11.4543 21.5149 10.9088 20.408 11.7786C17.658 13.938 13.2458 17.2219 11.7866 18.1463C10.4993 18.9613 9.82828 19.1005 9.02584 18.9613C7.56188 18.7079 6.20418 18.3152 5.09605 17.8369C3.59865 17.1908 3.67149 15.0488 5.09485 14.4251L25.514 5.47919Z"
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
      <g filter="url(#filter0_i_167_2258)">
        <path
          d="M13.7871 27.0405C20.7677 24.0772 25.4215 22.1234 27.7484 21.1795C34.3998 18.4841 35.7802 18.016 36.6818 18.0001C36.8801 17.997 37.3215 18.0448 37.6096 18.2718C37.849 18.4632 37.9163 18.722 37.95 18.9038C37.9799 19.0853 38.0211 19.4991 37.9874 19.8221C37.6283 23.5117 36.0683 32.4651 35.2752 36.5976C34.9423 38.3461 34.2801 38.9324 33.6404 38.9896C32.2488 39.1143 31.1938 38.0942 29.8471 37.2341C27.7409 35.8877 26.5513 35.0499 24.505 33.7364C22.1407 32.2182 23.6745 31.3837 25.0212 30.0202C25.3729 29.6633 31.5006 24.2328 31.6165 23.7403C31.6315 23.6787 31.6465 23.449 31.5043 23.3279C31.3659 23.2065 31.1601 23.2481 31.0105 23.2809C30.7973 23.3276 27.4341 25.4961 20.9099 29.7861C19.956 30.4256 19.0918 30.7373 18.3137 30.7209C17.4607 30.703 15.8147 30.2499 14.5914 29.8627C13.095 29.3876 11.9017 29.1364 12.0064 28.3296C12.0588 27.9096 12.6536 27.4798 13.7871 27.0405Z"
          fill="url(#paint0_linear_167_2258)"
        />
      </g>
      <defs>
        <filter
          id="filter0_i_167_2258"
          x="12"
          y="18"
          width="26"
          height="21"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB">
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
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
            values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0"
          />
          <feBlend
            mode="plus-lighter"
            in2="shape"
            result="effect1_innerShadow_167_2258"
          />
        </filter>
        <linearGradient
          id="paint0_linear_167_2258"
          x1="26.5"
          y1="20"
          x2="33.5"
          y2="39.5"
          gradientUnits="userSpaceOnUse">
          <stop stop-color="#30B1F4" />
          <stop offset="1" stop-color="#1C9DE0" />
        </linearGradient>
      </defs>
    </svg>
  );
};
