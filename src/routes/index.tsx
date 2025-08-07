import { CounterPage } from '@/pages/CounterPage';
import { HomePage } from '@/pages/HomePage';
import { AppShell, Container } from '@mantine/core';
import { useRoutes } from 'react-router-dom';

export function AppRoutes() {
  const routes = [
    {
      path: '/',
      element: <HomePage />,
    },
    {
      path: '/counter',
      element: <CounterPage />,
    },
  ];

  const element = useRoutes([...routes]);

  return (
    <AppShell padding="md">
      <AppShell.Main>
        <Container size="md">
          {element}
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}