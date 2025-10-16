import React from 'react';
import styled from 'styled-components';
import { color } from '@/shared/lib/themes';

export const Switch = ({ name, isActive, handleToggle }) => {
  return (
    <>
      <SwitchInput checked={isActive} onChange={handleToggle} id={name} />
      <SwitchLabel
        htmlFor={name}
        className="switch-label"
        isActive={isActive}
      />
    </>
  );
};

const SwitchInput = styled.input.attrs({
  type: 'checkbox',
  hidden: true,
})``;

const SwitchLabel = styled.label<{ isActive: boolean }>`
  display: inline-block;
  position: relative;
  width: 48px;
  height: 26px;
  border-radius: 20px;
  background: ${({ isActive }) =>
    isActive ? color('surfaceBrandLight') : '#dfd9ea'};
  transition: background 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  vertical-align: middle;
  cursor: pointer;

  &:before {
    content: '';
    position: absolute;
    top: 3px;
    left: ${({ isActive }) => (isActive ? '24px' : '4px')};
    width: 20px;
    height: 20px;
    background: ${({ isActive }) =>
      isActive ? color('surfaceBrand') : '#fafafa'};
    border-radius: 50%;
    transition:
      left 0.28s cubic-bezier(0.4, 0, 0.2, 1),
      background 0.28s cubic-bezier(0.4, 0, 0.2, 1),
      box-shadow 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:active:before {
    box-shadow:
      0 2px 8px rgba(0, 0, 0, 0.28),
      0 0 0 20px rgba(128, 128, 128, 0.1);
  }
`;
