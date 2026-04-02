'use client';

import type { MouseEventHandler, ReactNode } from 'react';

import { Button as MuiButton, CircularProgress, type ButtonProps as MuiButtonProps } from '@mui/material';

type ButtonLikeProps = {
  ariaLabel?: string;
  children: ReactNode;
  className?: string;
  color?: MuiButtonProps['color'];
  disabled?: boolean;
  fullWidth?: boolean;
  href?: string;
  loading?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  rel?: string;
  size?: 'lg' | 'md' | 'sm';
  startIcon?: ReactNode;
  target?: string;
  type?: 'button' | 'reset' | 'submit';
  variant?: 'contained' | 'ghost' | 'outlined' | 'primary' | 'secondary' | 'text';
};

export function Button(props: ButtonLikeProps) {
  const {
    ariaLabel,
    className,
    color,
    disabled,
    fullWidth,
    href,
    loading = false,
    onClick,
    rel,
    size = 'md',
    startIcon,
    target,
    type = 'button',
    variant = 'primary',
    children,
  } = props;

  const muiVariant: 'contained' | 'outlined' | 'text' =
    variant === 'secondary' ? 'outlined' : variant === 'ghost' ? 'text' : variant === 'primary' ? 'contained' : variant;
  const muiSize: 'large' | 'medium' | 'small' = size === 'lg' ? 'large' : size === 'sm' ? 'small' : 'medium';

  const isDisabled = disabled || loading;

  const spinnerSize = size === 'lg' ? 22 : size === 'sm' ? 16 : 20;

  const commonProps = {
    ...(ariaLabel ? { 'aria-label': ariaLabel } : {}),
    ...(className ? { className } : {}),
    ...(color ? { color } : {}),
    disabled: isDisabled,
    ...(fullWidth !== undefined ? { fullWidth } : {}),
    ...(onClick ? { onClick } : {}),
    ...(startIcon && !loading ? { startIcon } : {}),
    size: muiSize,
    variant: muiVariant,
    sx: loading
      ? { pointerEvents: 'none' as const }
      : undefined,
  };

  const content = loading ? (
    <>
      <CircularProgress
        color="inherit"
        size={spinnerSize}
        sx={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          marginLeft: `${-spinnerSize / 2}px`,
          marginTop: `${-spinnerSize / 2}px`,
        }}
      />
      <span style={{ visibility: 'hidden' }}>{children}</span>
    </>
  ) : (
    children
  );

  if (href) {
    return (
      <MuiButton
        {...(commonProps as any)}
        component="a"
        href={href}
        {...(rel ? { rel } : {})}
        {...(target ? { target } : {})}
      >
        {content}
      </MuiButton>
    );
  }

  return (
    <MuiButton
      {...(commonProps as any)}
      type={type}
    >
      {content}
    </MuiButton>
  );
}
