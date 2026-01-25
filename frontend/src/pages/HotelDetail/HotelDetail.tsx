import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Grid, Title, Text, Group, Image, Rating, Badge, Button, Stack, Card, List, Divider, Tabs, Paper, Avatar } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import BookingModal from '../../components/BookingModal/BookingModal';
import { mockHotels } from '../../data/mockData';
import { MapPin, Star, Wifi, Coffee, Car, Users, Wind } from 'lucide-react';


const HotelDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const hotel = mockHotels.find(h => h.id === id);
  const [selectedRoomType, setSelectedRoomType] = useState<any>(null);
  const [opened, { open, close }] = useDisclosure(false);

  if (!hotel) {
    return (
      <Container size="xl" py="xl">
        <Title order={2}>Отель не найден</Title>
      </Container>
    );
  }

  const handleBookRoom = (roomType: any) => {
    setSelectedRoomType(roomType);
    open();
  };

  const handleBookingSubmit = async (data: any) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Броинрование отправлено:', {
      hotel: hotel.name,
      room: selectedRoomType?.name,
      ...data,
    });
    alert('Бронирование успешно подтверждено!');
  };

  const amenitiesIcons: Record<string, any> = {
    'WiFi': Wifi,
    'Pool': Users,
    'Spa': Star,
    'Gym': Users,
    'Restaurant': Coffee,
    'Parking': Car,
    'Air Conditioning': Wind,
  };

  return (
    <Container size="xl" py="xl">
      <Stack gap="xl">
        <Stack gap="xs">
          <Title order={1}>{hotel.name}</Title>
          <Group>
            <Group gap="xs">
              <MapPin size={18} />
              <Text>{hotel.location}, {hotel.city}, {hotel.country}</Text>
            </Group>
            <Group gap="xs">
              <Rating value={hotel.rating} fractions={2} readOnly />
              <Text fw={500}>{hotel.rating.toFixed(1)}</Text>
              <Text c="dimmed">({hotel.reviewCount} отзывов)</Text>
            </Group>
          </Group>
        </Stack>

        <Grid>
          <Grid.Col span={{ base: 12, lg: 8 }}>
            <Image
              src={hotel.images[0]}
              height={400}
              radius="md"
              alt={hotel.name}
              fit="cover"
            />
            <Group mt="md" gap="xs">
              {hotel.images.slice(1).map((img, index) => (
                <Image
                  key={index}
                  src={img}
                  height={100}
                  width="30%"
                  radius="sm"
                  alt={`${hotel.name} ${index + 1}`}
                  fit="cover"
                />
              ))}
            </Group>
          </Grid.Col>
          <Grid.Col span={{ base: 12, lg: 4 }}>
            <Paper withBorder p="lg" radius="md">
              <Stack gap="md">
                <Title order={3}>Основная информация</Title>
                <List spacing="sm">
                  <List.Item icon={<Star size={16} />}>Рейтинг {hotel.rating.toFixed(1)} на основе {hotel.reviewCount} отзывов</List.Item>
                  <List.Item icon={<MapPin size={16} />}>Расположение: {hotel.city}, {hotel.country}</List.Item>
                  <List.Item>От ${hotel.price}/ночь</List.Item>
                </List>
                <Divider />
                <Title order={4}>Удобства</Title>
                <Group gap="xs">
                  {hotel.amenities.slice(0, 6).map((amenity, index) => {
                    const Icon = amenitiesIcons[amenity];
                    return (
                      <Badge
                        key={index}
                        variant="light"
                        leftSection={Icon ? <Icon size={12} /> : undefined}
                      >
                        {amenity}
                      </Badge>
                    );
                  })}
                </Group>
                <Button size="lg" fullWidth onClick={() => handleBookRoom(hotel.roomTypes[0])}>Забронировать сейчас</Button>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>

        <Tabs defaultValue="overview">
          <Tabs.List>
            <Tabs.Tab value="overview">Обзор</Tabs.Tab>
            <Tabs.Tab value="rooms">Номера</Tabs.Tab>
            <Tabs.Tab value="reviews">Отзывы</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="overview" pt="md">
            <Stack gap="md">
              <Title order={3}>Об отеле</Title>
              <Text>{hotel.description}</Text>
              
              <Title order={4}>Удобства</Title>
              <Grid>
                {hotel.amenities.map((amenity, index) => {
                  const Icon = amenitiesIcons[amenity];
                  return (
                    <Grid.Col key={index} span={{ base: 6, sm: 4, md: 3 }}>
                      <Group gap="xs">
                        {Icon && <Icon size={18} />}
                        <Text>{amenity}</Text>
                      </Group>
                    </Grid.Col>
                  );
                })}
              </Grid>
            </Stack>
          </Tabs.Panel>

          <Tabs.Panel value="rooms" pt="md">
            <Stack gap="lg">
              {hotel.roomTypes.map((roomType) => (
                <Card key={roomType.id} withBorder>
                  <Grid>
                    <Grid.Col span={{ base: 12, md: 4 }}>
                      <Image
                        src={roomType.images[0]}
                        height={200}
                        radius="md"
                        alt={roomType.name}
                        fit="cover"
                      />
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 8 }}>
                      <Stack gap="sm">
                        <Group justify="space-between">
                          <Title order={4}>{roomType.name}</Title>
                          <Text fw={500} size="lg">${roomType.price}/ночь</Text>
                        </Group>
                        <Text c="dimmed">{roomType.description}</Text>
                        <Group>
                          <Badge variant="light">Вместимость: {roomType.capacity} гостей</Badge>
                          {roomType.amenities.slice(0, 3).map((amenity, index) => (
                            <Badge key={index} variant="outline">{amenity}</Badge>
                          ))}
                        </Group>
                        <Group justify="space-between" mt="md">
                          <List size="sm">
                            {roomType.amenities.map((amenity, index) => (
                              <List.Item key={index}>{amenity}</List.Item>
                            ))}
                          </List>
                          <Button onClick={() => handleBookRoom(roomType)}>Выбрать номер</Button>
                        </Group>
                      </Stack>
                    </Grid.Col>
                  </Grid>
                </Card>
              ))}
            </Stack>
          </Tabs.Panel>

          <Tabs.Panel value="reviews" pt="md">
            <Stack gap="md">
              <Group justify="space-between">
                <Stack gap={0}>
                  <Title order={3}>Отзывы гостей</Title>
                  <Group>
                    <Rating value={hotel.rating} size="lg" readOnly />
                    <Text fw={500} size="lg">{hotel.rating.toFixed(1)}</Text>
                    <Text c="dimmed">• {hotel.reviewCount} отзывов</Text>
                  </Group>
                </Stack>
              </Group>
              
              <Card withBorder>
                <Stack gap="md">
                  <Group>
                    <Avatar color="blue" radius="xl">СЧ</Avatar>
                    <Stack gap={0}>
                      <Text fw={500}>Сергей Чернышёв</Text>
                      <Text size="sm" c="dimmed">Декабрь 2024</Text>
                    </Stack>
                    <Rating value={5} readOnly />
                  </Group>
                  <Text>
                    Замечательный отдых! Отель превзошел все ожидания. Номер был просторным и чистым, 
                    персонал дружелюбным, а расположение идеальным.
                  </Text>
                </Stack>
              </Card>
            </Stack>
          </Tabs.Panel>
        </Tabs>

        {selectedRoomType && (
          <BookingModal
            opened={opened}
            onClose={close}
            hotel={hotel}
            roomType={selectedRoomType}
            onSubmit={handleBookingSubmit}
          />
        )}
      </Stack>
    </Container>
  );
};

export default HotelDetail;
