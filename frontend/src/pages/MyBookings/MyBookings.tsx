import React, { useState } from 'react';
import { Container, Title, Text, Card, Group, Stack, Badge, Button, Tabs, Alert, Modal, Grid, Image } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { mockBookings, mockHotels } from '../../data/mockData';
import { Calendar, MapPin, Users, CreditCard, X, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';


const MyBookings: React.FC = () => {
  const [activeTab, _] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [opened, { open, close }] = useDisclosure(false);

  const bookingsWithHotels = mockBookings.map(booking => {
    const hotel = mockHotels.find(h => h.id === booking.hotelId);
    const roomType = hotel?.roomTypes.find(r => r.id === booking.roomTypeId);
    return {
      ...booking,
      hotel,
      roomType,
    };
  });

  const filteredBookings = bookingsWithHotels.filter(booking => {
    switch (activeTab) {
      case 'upcoming':
        return booking.status === 'confirmed' && new Date(booking.checkIn) > new Date();
      case 'past':
        return booking.status === 'confirmed' && new Date(booking.checkIn) < new Date();
      case 'cancelled':
        return booking.status === 'cancelled';
      default:
        return true;
    }
  });

  const handleCancelBooking = (booking: any) => {
    setSelectedBooking(booking);
    open();
  };

  const confirmCancel = () => {
    console.log('Cancelling booking:', selectedBooking?.id);
    // Add cancellation logic here
    close();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'green';
      case 'pending': return 'yellow';
      case 'cancelled': return 'red';
      default: return 'gray';
    }
  };

  return (
    <Container size="xl" py="xl">
      <Stack gap="xl">
        <Stack gap="xs">
          <Title order={1}>My Bookings</Title>
          <Text c="dimmed">Manage your upcoming, past, and cancelled bookings</Text>
        </Stack>

        <Tabs value={activeTab} onChange={(value) => setSelectedBooking(value as any)}>
          <Tabs.List>
            <Tabs.Tab value="upcoming">Upcoming</Tabs.Tab>
            <Tabs.Tab value="past">Past</Tabs.Tab>
            <Tabs.Tab value="cancelled">Cancelled</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value={activeTab} pt="md">
            {filteredBookings.length === 0 ? (
              <Alert 
                variant="light" 
                color="blue" 
                title={`No ${activeTab} bookings`}
                icon={<AlertCircle size={20} />}
              >
                {activeTab === 'upcoming' 
                  ? "You don't have any upcoming bookings."
                  : `You don't have any ${activeTab} bookings.`}
              </Alert>
            ) : (
              <Stack gap="md">
                {filteredBookings.map((booking) => (
                  <Card key={booking.id} withBorder shadow="sm">
                    <Grid>
                      <Grid.Col span={{ base: 12, md: 4 }}>
                        <Image
                          src={booking.hotel?.images[0]}
                          height={200}
                          radius="md"
                          alt={booking.hotel?.name}
                          fit="cover"
                        />
                      </Grid.Col>
                      <Grid.Col span={{ base: 12, md: 8 }}>
                        <Stack gap="sm">
                          <Group justify="space-between">
                            <Title order={4}>{booking.hotel?.name}</Title>
                            <Badge color={getStatusColor(booking.status)}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </Badge>
                          </Group>
                          
                          <Group gap="lg">
                            <Group gap="xs">
                              <MapPin size={16} />
                              <Text size="sm">{booking.hotel?.location}, {booking.hotel?.city}</Text>
                            </Group>
                            <Group gap="xs">
                              <Users size={16} />
                              <Text size="sm">{booking.guests} guests • {booking.roomType?.name}</Text>
                            </Group>
                          </Group>

                          <Group gap="lg" mt="sm">
                            <Stack gap={0}>
                              <Text size="sm" fw={500}>Check-in</Text>
                              <Group gap="xs">
                                <Calendar size={16} />
                                <Text>{format(booking.checkIn, 'MMM dd, yyyy')}</Text>
                              </Group>
                            </Stack>
                            <Stack gap={0}>
                              <Text size="sm" fw={500}>Check-out</Text>
                              <Group gap="xs">
                                <Calendar size={16} />
                                <Text>{format(booking.checkOut, 'MMM dd, yyyy')}</Text>
                              </Group>
                            </Stack>
                            <Stack gap={0}>
                              <Text size="sm" fw={500}>Total</Text>
                              <Group gap="xs">
                                <CreditCard size={16} />
                                <Text fw={500}>${booking.totalPrice}</Text>
                              </Group>
                            </Stack>
                          </Group>

                          <Group justify="space-between" mt="md">
                            <Text size="sm" c="dimmed">Booking ID: {booking.id} • {format(booking.createdAt, 'MMM dd, yyyy')}</Text>
                            {activeTab === 'upcoming' && (
                              <Button
                                variant="outline"
                                color="red"
                                leftSection={<X size={16} />}
                                onClick={() => handleCancelBooking(booking)}
                              >
                                Cancel Booking
                              </Button>
                            )}
                          </Group>
                        </Stack>
                      </Grid.Col>
                    </Grid>
                  </Card>
                ))}
              </Stack>
            )}
          </Tabs.Panel>
        </Tabs>
      </Stack>

      <Modal opened={opened} onClose={close} title="Cancel Booking" centered>
        <Stack gap="md">
          <Text>Are you sure you want to cancel your booking at {selectedBooking?.hotel?.name}?</Text>
          <Text size="sm" c="dimmed">Cancellation fees may apply. Please check the cancellation policy.</Text>
          <Group justify="flex-end" mt="md">
            <Button variant="outline" onClick={close}>Keep Booking</Button>
            <Button color="red" onClick={confirmCancel}>Cancel Booking</Button>
          </Group>
        </Stack>
      </Modal>
    </Container>
  );
};

export default MyBookings;
