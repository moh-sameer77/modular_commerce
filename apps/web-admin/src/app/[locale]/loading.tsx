import { Grid, Skeleton, Stack } from '@mui/material';

export default function AdminLoading() {
  return (
    <Stack spacing={3} sx={{ pb: 6 }}>
      <Skeleton height={36} width="24%" />
      <Skeleton height={64} width="56%" />
      <Grid container spacing={3}>
        {Array.from({ length: 4 }).map((_, index) => (
          <Grid key={index} size={{ md: 6, xs: 12 }}>
            <Skeleton height={240} sx={{ borderRadius: 6 }} variant="rounded" />
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
