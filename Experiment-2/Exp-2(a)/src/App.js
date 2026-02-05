import * as React from 'react';
import { Container, Grid, Typography, Paper } from '@mui/material';

export default function App() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Responsive Material UI Layout
      </Typography>
      <Grid container spacing={3}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Paper sx={{ p: 3 }} elevation={3}>
              <Typography variant="h6">Section {i + 1}</Typography>
              <Typography variant="body2">
                This section adjusts based on screen size.
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
