import React, { useState } from 'react';
import { Container, Grid, Title, Text, Group, Select, Stack, Pagination, Center, Loader, Alert } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import HotelCard from '../../components/HotelCard/HotelCard';
import SearchFilters from '../../components/SearchFilters/SearchFilters';
import BookingModal from '../../components/BookingModal/BookingModal';
import type { Hotel, SearchFilters as SearchFiltersType } from '../../types';
import { mockHotels } from '../../data/mockData';
import { Info } from 'lucide-react';


const Home: React.FC = () => {
  const [filters, setFilters] = useState<SearchFiltersType>({
    destination: '',
    checkIn: null,
    checkOut: null,
    guests: 2,
    rooms: 1,
    minPrice: 0,
    maxPrice: 500,
    rating: 0,
    amenities: [],
  });

  const [sortBy, setSortBy] = useState('popular');
  const [activePage, setActivePage] = useState(1);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [selectedRoomType, setSelectedRoomType] = useState<any>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [opened, { open, close }] = useDisclosure(false);

  const filteredHotels = mockHotels.filter((hotel) => {
    if (filters.destination && 
        !hotel.city.toLowerCase().includes(filters.destination.toLowerCase()) &&
        !hotel.name.toLowerCase().includes(filters.destination.toLowerCase())) {
      return false;
    }
    if (hotel.price < filters.minPrice || hotel.price > filters.maxPrice) {
      return false;
    }
    if (hotel.rating < filters.rating) {
      return false;
    }
    if (filters.amenities.length > 0) {
      if (!filters.amenities.every(amenity => hotel.amenities.includes(amenity))) {
        return false;
      }
    }
    return true;
  });

  const sortedHotels = [...filteredHotels].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return b.reviewCount - a.reviewCount;
    }
  });

  const itemsPerPage = 6;
  const totalPages = Math.ceil(sortedHotels.length / itemsPerPage);
  const paginatedHotels = sortedHotels.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const handleBookHotel = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setSelectedRoomType(hotel.roomTypes[0]);
    open();
  };

  const handleBookingSubmit = async (data: any) => {
    setIsBooking(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Бронирование отправлено:', {
      hotel: selectedHotel?.name,
      room: selectedRoomType?.name,
      ...data,
    });
    setIsBooking(false);
    // Show success notification
    alert('Бронирование успешно подтверждено!');
  };

  return (
    <Container size="xl" py="xl">
      <Stack gap="xl">
        <Stack gap="xs" align="center" mb="lg">
          <Title order={1} style={{ textAlign: 'center' }}>
            Найдите идеальное место для отдыха
          </Title>
          <Text c="dimmed" size="lg" style={{ textAlign: 'center' }}>
            Бронируйте отели, апартаменты и дома для отпуска по всему миру
          </Text>
        </Stack>

        <Grid>
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <SearchFilters filters={filters} onChange={setFilters} onSearch={() => setActivePage(1)}/>
          </Grid.Col>
          <Grid.Col span={{ base: 12, lg: 8 }}>
            <Stack gap="md">
              <Group justify="space-between">
                <Text size="lg" fw={500}>Найдено {filteredHotels.length} объектов</Text>
                <Select
                  placeholder="Сортировать по"
                  value={sortBy}
                  onChange={(value) => setSortBy(value || 'popular')}
                  data={[
                    { value: 'popular', label: 'Популярные' },
                    { value: 'rating', label: 'Высокий рейтинг' },
                    { value: 'price-low', label: 'Цена: по возрастанию' },
                    { value: 'price-high', label: 'Цена: по убыванию' },
                  ]}
                  style={{ width: 200 }}
                />
              </Group>

              {isBooking && (
                <Center py="xl">
                  <Loader size="lg" />
                </Center>
              )}

              {!isBooking && (
                <>
                  {filteredHotels.length > 0 ? (
                    <>
                      <Grid>
                        {paginatedHotels.map((hotel) => (
                          <Grid.Col key={hotel.id} span={{ base: 12, sm: 6, lg: 4 }}>
                            <HotelCard hotel={hotel} onBook={handleBookHotel} />
                          </Grid.Col>
                        ))}
                      </Grid>

                      {totalPages > 1 && (
                        <Center mt="xl">
                          <Pagination
                            value={activePage}
                            onChange={setActivePage}
                            total={totalPages}
                            siblings={1}
                            boundaries={1}
                          />
                        </Center>
                      )}
                    </>
                  ) : (
                    <Alert 
                      variant="light" 
                      color="blue" 
                      title="Отели не найдены"
                      icon={<Info size={20} />}
                    >
                      Попробуйте изменить параметры поиска или выберите другое направление.
                    </Alert>
                  )}
                </>
              )}
            </Stack>
          </Grid.Col>
        </Grid>

        {selectedHotel && selectedRoomType && (
          <BookingModal
            opened={opened}
            onClose={close}
            hotel={selectedHotel}
            roomType={selectedRoomType}
            onSubmit={handleBookingSubmit}
          />
        )}
      </Stack>
    </Container>
  );
};

export default Home;
