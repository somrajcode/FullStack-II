import * as React from 'react';
import {
  ThemeProvider,
  createTheme,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
} from '@mui/material';

const darkTheme = createTheme({
  palette: { mode: 'dark' },
});

export default function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Admin Panel
          </Typography>
          <Button color="inherit">Logout</Button>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5">Card 1</Typography>
                <Button variant="contained" fullWidth sx={{ mt: 2 }}>
                  Action
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5">Card 2</Typography>
                <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                  Edit
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h5">Stats</Typography>
                <Button variant="contained" fullWidth sx={{ mt: 2 }}>
                  View
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </ThemeProvider>
  );
}
