export const CheckIcon = ({ color, stroke }) => {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M8 15.619C12.2079 15.619 15.619 12.2079 15.619 8C15.619 3.79211 12.2079 0.380951 8 0.380951C3.79211 0.380951 0.380951 3.79211 0.380951 8C0.380951 12.2079 3.79211 15.619 8 15.619Z"
        fill={color}
      />
      <path
        d="M5.00009 8.85723L6.90485 10.762L11.6668 6.00009"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
