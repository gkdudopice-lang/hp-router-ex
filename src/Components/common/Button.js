import React from "react";
import styled, { css } from "styled-components";

const StyledBtn = styled.button`
  width: 100%;
  height: 50px;
  color: var(--text);
  background-color: var(--surface-2);
  font-size: 15px;
  font-weight: 700;
  border: 1px solid var(--border);
  border-radius: 18px;
  cursor: not-allowed;

  ${({ $enabled }) =>
    $enabled &&
    css`
      color: white;
      background-color: var(--primary);
      border-color: var(--primary);
      cursor: pointer;

      &:hover {
        background-color: var(--primary-hover);
      }

      &:active {
        background-color: var(--primary);
      }
    `}
`;

const Button = ({ enabled, onClick, children, type = "button" }) => {
  return (
    <StyledBtn
      type={type}
      $enabled={enabled}
      disabled={!enabled}
      onClick={onClick}
    >
      {children}
    </StyledBtn>
  );
};

export default Button;
