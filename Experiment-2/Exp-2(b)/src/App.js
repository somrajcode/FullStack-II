import * as React from 'react';
import { Container, Grid, Typography, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  color: '#fff',
  background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
  [theme.breakpoints.down('md')]: {
    background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
  },
}));

export default function App() {
  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Typography variant="h3" align="center" gutterBottom>
        Responsive Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <StyledPaper>
            <Typography variant="h5">Main Panel</Typography>
          </StyledPaper>
        </Grid>
        <Grid item xs={12} md={4}>
          <StyledPaper>
            <Typography variant="h6">Sidebar</Typography>
          </StyledPaper>
        </Grid>
        <Grid item xs={12}>
          <StyledPaper>
            <Typography variant="h6">Footer Section</Typography>
          </StyledPaper>
        </Grid>
      </Grid>
    </Container>
  );
}
