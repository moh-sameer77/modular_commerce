"use client";

import { alpha, Box, Container, Stack, Typography } from "@mui/material";
import ErrorOutlineRounded from "@mui/icons-material/ErrorOutlineRounded";

import { Button, Card } from "@modular-commerce/ui";

export default function StorefrontError({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <Box
      sx={{
        overflow: "hidden",
        pb: 14,
        position: "relative",
        pt: { md: 8, xs: 5 },
        "&::before": {
          background:
            "radial-gradient(circle at top center, rgba(223, 231, 213, 0.36), transparent 24%), repeating-linear-gradient(90deg, rgba(219, 211, 195, 0.08) 0px, rgba(219, 211, 195, 0.08) 24px, transparent 24px, transparent 104px)",
          content: '""',
          inset: 0,
          opacity: 0.5,
          pointerEvents: "none",
          position: "absolute",
        },
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            background:
              "linear-gradient(180deg, rgba(250,245,236,0.96), rgba(246,240,231,0.92))",
            borderRadius: { md: "40px", xs: "28px" },
            boxShadow: "0 20px 46px rgba(83, 99, 74, 0.08)",
            textAlign: "center",
          }}
        >
          <Stack spacing={3} alignItems="center" sx={{ py: 3 }}>
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                bgcolor: (theme) => alpha(theme.palette.error.main, 0.08),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ErrorOutlineRounded
                sx={{ fontSize: 40, color: "error.main", opacity: 0.7 }}
              />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Something went wrong
            </Typography>
            <Typography
              color="text.secondary"
              variant="body2"
              sx={{ maxWidth: 360 }}
            >
              The storefront hit an unexpected issue while loading this page.
              Please try again or go back to the home page.
            </Typography>
            <Stack direction="row" spacing={1.5}>
              <Button onClick={() => reset()}>Try again</Button>
              <Button href="/en" variant="secondary">
                Go home
              </Button>
            </Stack>
          </Stack>
        </Card>
      </Container>
    </Box>
  );
}
