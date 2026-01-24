import React, { useState } from 'react';
import { Modal, Text, Group, Stack, NumberInput, Button, Card, Image, List, Divider, Paper } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { useForm } from '@mantine/form';
import type { Hotel, RoomType } from '../../types';
import { Calendar, Users, CheckCircle, X } from 'lucide-react';


interface BookingModalProps {
  opened: boolean;
  onClose: () => void;
  hotel: Hotel;
  roomType: RoomType;
  onSubmit: (data: BookingFormValues) => Promise<void>;
}

interface BookingFormValues {
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  rooms: number;
}

const BookingModal: React.FC<BookingModalProps> = ({
  opened,
  onClose,
  hotel,
  roomType,
  onSubmit,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<BookingFormValues>({
    initialValues: {
      checkIn: null,
      checkOut: null,
      guests: 1,
      rooms: 1,
    },
    validate: {
      checkIn: (value) => (!value ? 'Check-in date is required' : null),
      checkOut: (value) => (!value ? 'Check-out date is required' : null),
      guests: (value, values) => {
        if (!value || value < 1) return 'At least 1 guest is required';
        if (value > roomType.capacity * values.rooms) {
          return `Maximum ${roomType.capacity * values.rooms} guests for ${values.rooms} room(s)`;
        }
        return null;
      },
    },
  });

  const handleSubmit = async (values: BookingFormValues) => {
    setIsLoading(true);
    try {
      await onSubmit(values);
      form.reset();
      onClose();
    } catch (error) {
      console.error('Booking failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const calculateNights = () => {
    const { checkIn, checkOut } = form.values;
    if (!checkIn || !checkOut) return 0;
    const diff = checkOut.getTime() - checkIn.getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  const nights = calculateNights();
  const totalPrice = nights * roomType.price * form.values.rooms;

  const handleDateChange = (dates: [string | null, string | null]) => {
    const start = dates[0] ? new Date(dates[0]) : null;
    const end = dates[1] ? new Date(dates[1]) : null;
    
    form.setValues({
      ...form.values,
      checkIn: start,
      checkOut: end,
    });
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={`Book ${hotel.name}`}
      size="lg"
      centered
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="lg">
          <Card withBorder padding="lg">
            <Group align="flex-start">
              <Image
                src={roomType.images[0]}
                width={120}
                height={120}
                radius="md"
                alt={roomType.name}
              />
              <Stack gap="xs" style={{ flex: 1 }}>
                <Text fw={500} size="lg">{roomType.name}</Text>
                <Text c="dimmed" size="sm">{roomType.description}</Text>
                <Group>
                  <Text fw={500}>${roomType.price}/night</Text>
                  <Text size="sm" c="dimmed">• Capacity: {roomType.capacity} guests</Text>
                </Group>
                <List size="sm" spacing="xs">
                  {roomType.amenities.slice(0, 3).map((amenity, index) => (
                    <List.Item key={index}>{amenity}</List.Item>
                  ))}
                  {roomType.amenities.length > 3 && (
                    <List.Item>+{roomType.amenities.length - 3} more</List.Item>
                  )}
                </List>
              </Stack>
            </Group>
          </Card>

          <DatePickerInput
            type="range"
            label="Check-in / Check-out"
            placeholder="Select dates"
            leftSection={<Calendar size={16} />}
            minDate={new Date()}
            value={[form.values.checkIn, form.values.checkOut]}
            onChange={handleDateChange}
            error={form.errors.checkIn || form.errors.checkOut}
          />

          <Group grow>
            <NumberInput
              label="Guests"
              placeholder="Number of guests"
              leftSection={<Users size={16} />}
              min={1}
              max={roomType.capacity * form.values.rooms}
              {...form.getInputProps('guests')}
            />
            <NumberInput
              label="Rooms"
              placeholder="Number of rooms"
              min={1}
              max={5}
              {...form.getInputProps('rooms')}
            />
          </Group>

          {nights > 0 && (
            <Paper withBorder p="md" radius="md">
              <Stack gap="xs">
                <Text fw={500} size="lg" mb="xs">Booking Summary</Text>
                <Group justify="space-between">
                  <Text size="sm">Room price</Text>
                  <Text size="sm">${roomType.price} × {nights} nights</Text>
                </Group>
                <Group justify="space-between">
                  <Text size="sm">Number of rooms</Text>
                  <Text size="sm">× {form.values.rooms}</Text>
                </Group>
                <Divider my="xs" />
                <Group justify="space-between">
                  <Text fw={500}>Total</Text>
                  <Text fw={500} size="lg">${totalPrice}</Text>
                </Group>
              </Stack>
            </Paper>
          )}

          <Group grow>
            <Button
              variant="outline"
              onClick={onClose}
              leftSection={<X size={20} />}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isLoading}
              leftSection={<CheckCircle size={20} />}
              disabled={nights === 0}
            >
              Confirm Booking
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
};

export default BookingModal;
