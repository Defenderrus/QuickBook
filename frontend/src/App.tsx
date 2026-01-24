import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MantineProvider, AppShell, Container } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { theme } from './theme';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import HotelDetail from './pages/HotelDetail/HotelDetail';
import MyBookings from './pages/MyBookings/MyBookings';


const App: React.FC = () => {
  return (
    <MantineProvider theme={theme}>
      <Notifications position="top-right" />
      <Router>
        <AppShell header={{ height: 60 }} padding="md">
          <AppShell.Header>
            <Container size="xl" h="100%">
              <Header />
            </Container>
          </AppShell.Header>
          
          <AppShell.Main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/hotel/:id" element={<HotelDetail />} />
              <Route path="/bookings" element={<MyBookings />} />
            </Routes>
          </AppShell.Main>
        </AppShell>
      </Router>
    </MantineProvider>
  );
};

export default App;
