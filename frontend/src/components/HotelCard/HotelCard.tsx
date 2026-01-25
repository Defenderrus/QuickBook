import React from 'react';
import { Card, Image, Text, Group, Badge, Button, Stack, Rating } from '@mantine/core';
import { MapPin } from 'lucide-react';
import type { Hotel } from '../../types';


interface HotelCardProps {
  hotel: Hotel;
  onBook: (hotel: Hotel) => void;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel, onBook }) => {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Card.Section>
        <Image
          src={hotel.images[0]}
          height={200}
          alt={hotel.name}
          fit="cover"
        />
      </Card.Section>

      <Stack gap="xs" mt="md">
        <Group justify="space-between" align="flex-start">
          <Text fw={500} size="lg" lineClamp={1}>{hotel.name}</Text>
          <Badge color="blue" variant="light">${hotel.price}/ночь</Badge>
        </Group>

        <Group gap="xs">
          <MapPin size={16} />
          <Text size="sm" c="dimmed">{hotel.location}, {hotel.city}</Text>
        </Group>

        <Text size="sm" c="dimmed" lineClamp={2}>{hotel.description}</Text>

        <Group justify="space-between" align="center">
          <Group gap="xs">
            <Rating value={hotel.rating} fractions={2} readOnly />
            <Text size="sm">{hotel.rating.toFixed(1)} ({hotel.reviewCount} отзывов)</Text>
          </Group>
          
          <Group gap="xs">
            {hotel.amenities.slice(0, 2).map((amenity, index) => (
              <Badge key={index} variant="outline" size="sm">{amenity}</Badge>
            ))}
          </Group>
        </Group>

        <Button fullWidth mt="sm" onClick={() => onBook(hotel)}>Забронировать</Button>
      </Stack>
    </Card>
  );
};

export default HotelCard;
