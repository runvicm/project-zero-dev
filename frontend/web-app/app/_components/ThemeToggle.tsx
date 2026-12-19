import { IconMoon, IconSun } from '@tabler/icons-react';

import {
  ActionIcon,
  Group,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import classes from './ThemeToogle.module.css';

export function ThemeToogle() {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  });

  return (
    <Group justify="center">
      <ActionIcon
        className={classes.button}
        onClick={() =>
          setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light')
        }
        variant="default"
        size="xl"
        radius="md"
        aria-label="Toggle color scheme"
      >
        <IconSun className={`${classes.icon} ${classes.light}`} />
        <IconMoon className={`${classes.icon} ${classes.dark}`} />
      </ActionIcon>
    </Group>
  );
}
