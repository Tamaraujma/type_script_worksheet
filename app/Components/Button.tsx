import type { ButtonProps } from "./Button.typed";

const Button = ({ text, type }: ButtonProps) => {
  return <button type={type}>{text}</button>;
};

export default Button;
