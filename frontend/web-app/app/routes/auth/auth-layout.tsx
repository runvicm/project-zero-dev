import { Box, Center, Flex, Group, Text, Title } from '@mantine/core';

import { Outlet } from 'react-router';
import classes from './Auth.module.css';
import { SITE_TEXT } from '~/lib/text/sites';
import { AlphaNotes } from './_components/AlphaNotes';
import { ThemeToogle } from '~/_components/ThemeToggle';

export default function LoginLayout() {
  return (
    <Flex className={classes.root}>
      <Box className={classes.body}>
        <Group className={classes.header}>
          <Box>
            <Title>{SITE_TEXT.name}</Title>
            <Text className={classes.subtitle}>{SITE_TEXT.subtitle}</Text>
          </Box>
          <ThemeToogle />
        </Group>

        <details className={classes.notesMobile}>
          <summary>{SITE_TEXT.alpha.title}</summary>
          <ul>
            <AlphaNotes />
          </ul>
        </details>

        <ul className={classes.notes}>
          <AlphaNotes />
        </ul>

        <footer className={classes.footer}>{SITE_TEXT.footer.copyright}</footer>
      </Box>

      <Center flex={1} p="xs">
        <Outlet />
      </Center>
    </Flex>
  );
}
