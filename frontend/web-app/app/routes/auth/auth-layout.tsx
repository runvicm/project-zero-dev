import { Box, Center, Flex, Group, Text, Title } from '@mantine/core';

import { Outlet } from 'react-router';
import classes from './Auth.module.css';

export default function LoginLayout() {
  return (
    <Flex className={classes.root}>
      <Box className={classes.body}>
        <Group wrap="nowrap" gap="sm">
          <Box>
            <Title>PRJ // ZERO</Title>
            <Text className={classes.subtitle}>
              This is a demo project for Zero
            </Text>
          </Box>
        </Group>

        <details className={classes.notesMobile}>
          <summary>Alpha version</summary>
          <ul>
            <li>Currently in version alpha</li>
            <li>Features may change or break</li>
            <li>Check back soon</li>
          </ul>
        </details>

        <ul className={classes.notes}>
          <li>Currently in version alpha</li>
          <li>Features may change or break</li>
          <li>Check back soon</li>
        </ul>

        <footer className={classes.footer}>© 2026 PRJ // ZERO</footer>
      </Box>

      <Center flex={1} p="xs">
        <Outlet />
      </Center>
    </Flex>
  );
}
