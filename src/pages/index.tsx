import * as React from 'react';
import Head from 'next/head';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ButtonPrimary from '@/components/atoms/ButtonPrimary/ButtonPrimary';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>App</title>
      </Head>
      <Container maxWidth="md">
        <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="60vh" gap={2}>
          <Typography variant="h4" component="h1">Welcome</Typography>
          <Typography variant="body1">Next.js + TypeScript + MUI is set up.</Typography>
          <ButtonPrimary label="Get Started" />
        </Box>
      </Container>
    </>
  );
}
