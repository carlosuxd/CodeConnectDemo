import styled from 'styled-components';
import { ButtonProps, ButtonVariant, ButtonSize } from './Button.types';

// Design tokens from Figma
const colors = {
  primary: '#00bc7d',
  text: '#0b0f13',
  secondary: '#f0f0f0',
  outline: 'transparent',
};

const getVariantStyles = (variant: ButtonVariant) => {
  switch (variant) {
    case 'primary':
      return {
        backgroundColor: colors.primary,
        color: colors.text,
        border: 'none',
      };
    case 'secondary':
      return {
        backgroundColor: colors.secondary,
        color: colors.text,
        border: 'none',
      };
    case 'outline':
      return {
        backgroundColor: colors.outline,
        color: colors.primary,
        border: `1px solid ${colors.primary}`,
      };
    default:
      return {
        backgroundColor: colors.primary,
        color: colors.text,
        border: 'none',
      };
  }
};

const getSizeStyles = (size: ButtonSize) => {
  switch (size) {
    case 'small':
      return {
        height: '36px',
        padding: '0 16px',
        fontSize: '14px',
        lineHeight: '20px',
      };
    case 'medium':
      return {
        height: '48px',
        padding: '0 24px',
        fontSize: '16px',
        lineHeight: '24px',
      };
    case 'large':
      return {
        height: '56px',
        padding: '0 32px',
        fontSize: '18px',
        lineHeight: '28px',
      };
    default:
      return {
        height: '48px',
        padding: '0 24px',
        fontSize: '16px',
        lineHeight: '24px',
      };
  }
};

const getSizeStylesString = (size: ButtonSize | undefined): string => {
  const sizeStyles = getSizeStyles(size || 'medium');
  return `
    height: ${sizeStyles.height};
    padding: ${sizeStyles.padding};
    font-size: ${sizeStyles.fontSize};
    line-height: ${sizeStyles.lineHeight};
  `;
};

const getVariantStylesString = (variant: ButtonVariant | undefined): string => {
  const variantStyles = getVariantStyles(variant || 'primary');
  return `
    background-color: ${variantStyles.backgroundColor};
    color: ${variantStyles.color};
    border: ${variantStyles.border};
  `;
};

const getHoverStyles = (variant: ButtonVariant | undefined): string => {
  const v = variant || 'primary';
  if (v === 'primary') {
    return `background-color: ${colors.primary}dd;`;
  } else if (v === 'secondary') {
    return `background-color: ${colors.secondary}dd;`;
  } else {
    return `border-color: ${colors.primary}dd;`;
  }
};

export const StyledButton = styled.button<ButtonProps>`
  /* Base styles matching Figma design */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  
  /* Typography from Figma */
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  font-weight: 700; /* Bold */
  font-style: normal;
  text-align: center;
  white-space: nowrap;
  
  /* Exact Figma specifications for medium size (default) */
  ${(props: ButtonProps) => getSizeStylesString(props.size)}
  
  /* Letter spacing from Figma */
  letter-spacing: -0.3125px;
  
  /* Border radius - fully rounded pill shape */
  border-radius: 9999px;
  
  /* Variant styles */
  ${(props: ButtonProps) => getVariantStylesString(props.variant)}
  
  /* Cursor and transitions */
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  
  /* Disabled state */
  ${(props: ButtonProps) =>
    props.disabled &&
    `
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  `}
  
  /* Hover state */
  &:hover:not(:disabled) {
    ${(props: ButtonProps) => getHoverStyles(props.variant)}
  }
  
  /* Active state */
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  
  /* Focus state */
  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: 2px;
  }
`;

