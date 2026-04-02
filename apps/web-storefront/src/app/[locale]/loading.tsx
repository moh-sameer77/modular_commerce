import { Box, Container, Grid, Skeleton, Stack } from "@mui/material";

export default function StorefrontLoading() {
  return (
    <Box
      sx={{
        overflow: "hidden",
        pb: 14,
        position: "relative",
        pt: { md: 5, xs: 3 },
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
      <Container>
        <Stack spacing={4}>
          {/* Hero section skeleton */}
          <Grid container spacing={3}>
            <Grid size={{ lg: 7, xs: 12 }}>
              <Skeleton
                variant="rounded"
                height={420}
                sx={{ borderRadius: 5 }}
              />
            </Grid>
            <Grid size={{ lg: 5, xs: 12 }}>
              <Skeleton
                variant="rounded"
                height={420}
                sx={{ borderRadius: 5 }}
              />
            </Grid>
          </Grid>

          {/* Section heading skeleton */}
          <Stack spacing={1.5}>
            <Skeleton width="15%" height={20} />
            <Skeleton width="55%" height={44} />
            <Skeleton width="40%" height={22} />
          </Stack>

          {/* Cards skeleton */}
          <Grid container spacing={3}>
            {Array.from({ length: 3 }).map((_, index) => (
              <Grid key={index} size={{ md: 4, xs: 12 }}>
                <Stack spacing={2}>
                  <Skeleton
                    variant="rounded"
                    height={200}
                    sx={{ borderRadius: 4 }}
                  />
                  <Skeleton width="70%" height={24} />
                  <Skeleton width="90%" height={18} />
                  <Skeleton width="50%" height={18} />
                </Stack>
              </Grid>
            ))}
          </Grid>

          {/* Capability cards skeleton */}
          <Grid container spacing={3}>
            {Array.from({ length: 3 }).map((_, index) => (
              <Grid key={index} size={{ md: 4, xs: 12 }}>
                <Skeleton
                  variant="rounded"
                  height={160}
                  sx={{ borderRadius: 5 }}
                />
              </Grid>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
