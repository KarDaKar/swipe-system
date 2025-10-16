import { InputHTMLAttributes, forwardRef } from 'react';
import styled from 'styled-components';
import { color } from '@/shared/lib/themes';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const SearchInput = forwardRef<HTMLInputElement, InputProps>(
  ({ ...props }, ref) => (
    <StyledInputWrapper>
      <StyledSearchIcon />
      <StyledInput ref={ref} {...props} />
    </StyledInputWrapper>
  ),
);

export const FakeSearchInput = ({ label, onClick }) => {
  return (
    <StyledInputWrapper onClick={onClick}>
      <StyledSearchIcon />
      <FakeInput>{label}</FakeInput>
    </StyledInputWrapper>
  );
};

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M9.58342 18.1253C4.87508 18.1253 1.04175 14.292 1.04175 9.58366C1.04175 4.87533 4.87508 1.04199 9.58342 1.04199C14.2917 1.04199 18.1251 4.87533 18.1251 9.58366C18.1251 14.292 14.2917 18.1253 9.58342 18.1253ZM9.58342 2.29199C5.55841 2.29199 2.29175 5.56699 2.29175 9.58366C2.29175 13.6003 5.55841 16.8753 9.58342 16.8753C13.6084 16.8753 16.8751 13.6003 16.8751 9.58366C16.8751 5.56699 13.6084 2.29199 9.58342 2.29199Z"
      fill="#8D8D91"
    />
    <path
      d="M18.3338 18.9585C18.1754 18.9585 18.0171 18.9002 17.8921 18.7752L16.2254 17.1085C15.9838 16.8669 15.9838 16.4669 16.2254 16.2252C16.4671 15.9835 16.8671 15.9835 17.1088 16.2252L18.7754 17.8919C19.0171 18.1335 19.0171 18.5335 18.7754 18.7752C18.6504 18.9002 18.4921 18.9585 18.3338 18.9585Z"
      fill="#8D8D91"
    />
  </svg>
);

const StyledInputWrapper = styled.label`
  width: calc(100vw - 64px);
  height: 40px;
  border-radius: 16px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  background-color: ${color('surfaceInput')};
  font-size: 16px;

  @media (min-width: 1024px) {
    width: 300px;
  }
`;

const StyledSearchIcon = styled(SearchIcon)`
  width: 18px;
  height: 18px;
  color: ${color('textSecondary')};
  flex-shrink: 0;
`;

const StyledInput = styled.input`
  flex: 1;
  display: flex;
  align-items: center;
  border: none;
  outline: none;
  background: transparent;
  margin: 0 0 0 8px;
  color: ${color('textMain')};
  font-size: 16px;

  &::placeholder {
    color: ${color('textSecondary')};
  }
`;

const FakeInput = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  border: none;
  outline: none;
  background: transparent;
  margin: 0 0 0 8px;
  color: ${color('textSecondary')};
  font-size: 14px;
`;

SearchInput.displayName = 'Input';
