import React from 'react';
import { Group, Title, Button, Avatar, Menu, rem } from '@mantine/core';
import { Link } from 'react-router-dom';
import { Home, BookOpen, User, LogOut, Settings } from 'lucide-react';


const Header: React.FC = () => {
  const user = {
    name: 'Сергей Чернышёв',
    email: 'postsergeyu@gmail.com',
    avatar: 'СЧ',
  };

  return (
    <Group h="100%" px="md" justify="space-between" style={{ flexWrap: 'nowrap' }}>
      <Group>
        <BookOpen size={28} color="var(--mantine-color-blue-6)" />
        <Title order={3} style={{ whiteSpace: 'nowrap' }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>QuickBook</Link>
        </Title>
      </Group>
      
      <Group gap="sm" style={{ flexWrap: 'nowrap' }}>
        <Button
          variant="subtle"
          leftSection={<Home size={18} />}
          component={Link}
          to="/"
          visibleFrom="sm"
        >
          Главная
        </Button>
        <Button
          variant="subtle"
          leftSection={<BookOpen size={18} />}
          component={Link}
          to="/bookings"
          visibleFrom="sm"
        >
          Мои бронирования
        </Button>
        
        <Menu shadow="md" width={200}>
          <Menu.Target>
            <Avatar 
              color="blue" 
              radius="xl" 
              style={{ cursor: 'pointer' }}
            >
              {user.avatar}
            </Avatar>
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Label>Аккаунт</Menu.Label>
            <Menu.Item
              leftSection={<User style={{ width: rem(14), height: rem(14) }} />}
            >
              {user.name}
            </Menu.Item>
            <Menu.Item
              leftSection={<Settings style={{ width: rem(14), height: rem(14) }} />}
            >
              Настройки
            </Menu.Item>
            <Menu.Divider />
            <Menu.Item
              leftSection={<LogOut style={{ width: rem(14), height: rem(14) }} />}
              color="red"
            >
              Выйти
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>
    </Group>
  );
};

export default Header;
