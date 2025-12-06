'use client';

import { StyledButton } from './Button.styles';
import { ButtonProps } from './Button.types';

/**
 * Button component matching Figma design specifications
 * 
 * Primary variant matches the exact Figma design:
 * - Background: #00bc7d (primary green)
 * - Height: 48px
 * - Fully rounded pill shape
 * - Inter Bold, 16px, line-height 24px, letter-spacing -0.3125px
 * - Text color: #0b0f13
 */
export const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  type = 'button',
  className,
}: ButtonProps) => {
  return (
    <StyledButton
      variant={variant}
      size={size}
      disabled={disabled}
      onClick={onClick}
      type={type}
      className={className}
    >
      {children}
    </StyledButton>
  );
};

