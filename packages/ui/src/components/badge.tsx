"use client";

import type { ReactNode } from "react";

import { Chip } from "@mui/material";

import { cn } from "@modular-commerce/shared-utils";

export type BadgeProps = {
  children?: ReactNode;
  className?: string;
  variant?: "ghost" | "soft" | "solid";
};

export function Badge({ children, className, variant = "soft" }: BadgeProps) {
  const color: "default" | "primary" | "secondary" =
    variant === "solid"
      ? "primary"
      : variant === "soft"
        ? "secondary"
        : "default";

  return (
    <Chip
      className={cn(className)}
      color={color}
      label={children}
      size="small"
      sx={{
        backdropFilter: "blur(12px)",
        border: variant === "ghost" ? "1px solid" : "none",
        borderColor: "divider",
        bgcolor:
          variant === "ghost"
            ? "transparent"
            : variant === "soft"
              ? "rgba(142, 162, 122, 0.12)"
              : undefined,
        color:
          variant === "ghost"
            ? "text.secondary"
            : variant === "soft"
              ? "primary.main"
              : undefined,
        maxWidth: "fit-content",
        px: 0.4,
        "& .MuiChip-label": {
          overflow: "visible",
          textOverflow: "clip",
          whiteSpace: "nowrap",
        },
      }}
    />
  );
}
