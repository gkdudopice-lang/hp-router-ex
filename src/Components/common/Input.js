import styled from "styled-components";

const StyledInput = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 1em;
  font-size: 15px;
  border: 1px solid var(--border-strong);
  border-radius: 18px;
  outline: none;
  background: var(--surface);
  color: var(--text);

  &::placeholder {
    color: var(--text-3);
  }

  &:focus {
    border-color: var(--primary);
  }
`;

const Input = ({ type = "text", value, onChange, placeholder }) => {
  return (
    <StyledInput
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};

export default Input;
