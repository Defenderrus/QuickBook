import React from 'react';
import { Paper, TextInput, NumberInput, MultiSelect, RangeSlider, Group, Button, Stack, Title, Text } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { Search, Calendar, Users as UsersIcon, Filter } from 'lucide-react';
import type { SearchFilters as SearchFiltersType } from '../../types';


interface SearchFiltersProps {
  filters: SearchFiltersType;
  onChange: (filters: SearchFiltersType) => void;
  onSearch: () => void;
}

const amenitiesOptions = [
  { value: 'WiFi', label: 'WiFi' },
  { value: 'Pool', label: 'Бассейн' },
  { value: 'Spa', label: 'СПА' },
  { value: 'Gym', label: 'Тренажёрный зал' },
  { value: 'Parking', label: 'Парковка' },
  { value: 'Breakfast', label: 'Завтрак' },
  { value: 'Air Conditioning', label: 'Кондиционер' },
  { value: 'Pet Friendly', label: 'Разрешены питомцы' },
  { value: 'Restaurant', label: 'Ресторан' },
  { value: 'Bar', label: 'Бар' },
  { value: 'Beach Access', label: 'Доступ к пляжу' },
  { value: 'Fireplace', label: 'Камин' },
];

const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onChange,
  onSearch,
}) => {
  const handleDateChange = (dates: [string | null, string | null]) => {
    const start = dates[0] ? new Date(dates[0]) : null;
    const end = dates[1] ? new Date(dates[1]) : null;
    
    onChange({ 
      ...filters, 
      checkIn: start, 
      checkOut: end
    });
  };

  return (
    <Paper p="lg" shadow="sm" radius="md" withBorder>
      <Stack gap="lg">
        <Group>
          <Filter size={20} />
          <Title order={4}>Фильтры</Title>
        </Group>

        <TextInput
          label="Направление"
          placeholder="Куда вы хотите поехать?"
          leftSection={<Search size={16} />}
          value={filters.destination}
          onChange={(e) => onChange({ ...filters, destination: e.target.value })}
        />

        <DatePickerInput
          type="range"
          label="Заезд / Выезд"
          placeholder="Выбор даты"
          leftSection={<Calendar size={16} />}
          value={[filters.checkIn, filters.checkOut]}
          onChange={handleDateChange}
        />

        <Group grow>
          <NumberInput
            label="Гости"
            placeholder="Количество гостей"
            leftSection={<UsersIcon size={16} />}
            min={1}
            max={10}
            value={filters.guests}
            onChange={(value) => onChange({ ...filters, guests: Number(value) })}
          />
          <NumberInput
            label="Номера"
            placeholder="Количество номеров"
            min={1}
            max={5}
            value={filters.rooms}
            onChange={(value) => onChange({ ...filters, rooms: Number(value) })}
          />
        </Group>

        <Stack gap="lg">
          <Text size="sm" fw={500}>Диапазон цен</Text>
          <RangeSlider
            min={0}
            max={1000}
            step={10}
            value={[filters.minPrice, filters.maxPrice]}
            onChange={(value) => onChange({ 
              ...filters, 
              minPrice: value[0], 
              maxPrice: value[1] 
            })}
            marks={[
              { value: 0, label: '$0' },
              { value: 250, label: '$250' },
              { value: 500, label: '$500' },
              { value: 750, label: '$750' },
              { value: 1000, label: '$1000' },
            ]}
          />
          <Group justify="space-between">
            <Text size="sm">${filters.minPrice}</Text>
            <Text size="sm">${filters.maxPrice}</Text>
          </Group>
        </Stack>

        <MultiSelect
          label="Amenities"
          placeholder="Select amenities"
          data={amenitiesOptions}
          value={filters.amenities}
          onChange={(value) => onChange({ ...filters, amenities: value })}
          clearable
          searchable
        />

        <Button onClick={onSearch} fullWidth size="md">Поиск отелей</Button>
      </Stack>
    </Paper>
  );
};

export default SearchFilters;
