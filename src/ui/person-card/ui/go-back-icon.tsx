export const GoBackIcon = ({ color }: { color: string }) => {
  return (
    // <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
    //   <path
    //     d="M12.5925 23.0001C7.39249 23.0001 3.17249 18.7701 3.17249 13.5801C3.17249 11.7101 3.72249 9.90014 4.76249 8.34014C4.99249 8.00014 5.46249 7.90014 5.80249 8.13014C6.14249 8.36014 6.24249 8.83014 6.01249 9.17014C5.14249 10.4701 4.68249 12.0001 4.68249 13.5701C4.68249 17.9401 8.23249 21.4901 12.6025 21.4901C16.9725 21.4901 20.5225 17.9401 20.5225 13.5701C20.5225 9.20014 16.9625 5.65014 12.5925 5.65014C11.6725 5.65014 10.7725 5.78014 9.92249 6.04014C9.52249 6.16014 9.10249 5.94014 8.98249 5.54014C8.86249 5.14014 9.08249 4.72014 9.48249 4.60014C10.4825 4.30014 11.5225 4.14014 12.5925 4.14014C17.7925 4.14014 22.0125 8.37014 22.0125 13.5601C22.0125 18.7501 17.7925 23.0001 12.5925 23.0001Z"
    //     fill={color}
    //   />
    //   <path
    //     d="M8.46252 6.32012C8.29252 6.32012 8.11252 6.26012 7.97252 6.14012C7.65252 5.86012 7.62252 5.39012 7.89252 5.08012L10.7825 1.76012C11.0525 1.45012 11.5325 1.41012 11.8425 1.69012C12.1525 1.96012 12.1825 2.44012 11.9125 2.75012L9.02252 6.06012C8.87252 6.23012 8.66252 6.32012 8.46252 6.32012Z"
    //     fill={color}
    //   />
    //   <path
    //     d="M11.8325 8.78013C11.6825 8.78013 11.5225 8.73013 11.3925 8.64013L8.01248 6.17013C7.68248 5.93013 7.61248 5.46013 7.85248 5.13013C8.09248 4.79013 8.56248 4.72013 8.90248 4.96013L12.2725 7.42013C12.6025 7.66013 12.6825 8.13013 12.4325 8.47013C12.2925 8.68013 12.0625 8.78013 11.8325 8.78013Z"
    //     fill={color}
    //   />
    // </svg>
    <svg
      width="24"
      height="25"
      viewBox="0 0 24 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_i_342_948)">
        <path
          d="M7.13 21.3101H15.13C17.89 21.3101 22.13 20.5 22.13 14.3101C22.13 8.5 17.89 7.31006 15.13 7.31006H4.13"
          stroke="#4C4C4C"
          stroke-width="3"
          stroke-miterlimit="10"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M9 12.8101L3 7.31006L9 1.81006"
          stroke="#4C4C4C"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </g>
      <defs>
        <filter
          id="filter0_i_342_948"
          x="0"
          y="0.310059"
          width="24"
          height="24.6899"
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
          <feGaussianBlur stdDeviation="2.70271" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0"
          />
          <feBlend
            mode="plus-lighter"
            in2="shape"
            result="effect1_innerShadow_342_948"
          />
        </filter>
      </defs>
    </svg>
  );
};
