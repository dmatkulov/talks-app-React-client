import React, { JSX } from 'react';
import { Button as NextButton } from '@heroui/react';

interface Props extends React.PropsWithChildren {
  icon?: JSX.Element;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  color?:
    | 'default'
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'danger'
    | undefined;
}

const Button = ({
  children,
  icon,
  className,
  color = 'primary',
  type,
  fullWidth,
}: Props) => {
  return (
    <NextButton
      startContent={icon}
      size="lg"
      color={color}
      variant="light"
      className={className}
      type={type}
      fullWidth={fullWidth}
    >
      {children}
    </NextButton>
  );
};

export default Button;
