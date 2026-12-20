import {
  Button,
  Card,
  createTheme,
  Title,
  type MantineTheme,
} from '@mantine/core';

// import cardClasses from './card.module.css';
import buttonClasses from './button.module.css';
import titleClasses from './Title.module.css';

const byVariant =
  (classes: Record<string, string>) =>
  (_theme: MantineTheme, props: { variant?: string }) => ({
    root: props.variant ? classes[props.variant] : undefined,
  });

export const theme = createTheme({
  fontFamily: "'Zen Kaku Gothic New', ui-sans-serif, system-ui, sans-serif",
  fontSmoothing: true,
  headings: {
    fontFamily: "'Shippori Mincho B1', serif",
    fontWeight: '700',
  },
  components: {
    Title: Title.extend({
      classNames: titleClasses,
    }),
    Button: Button.extend({
      defaultProps: { variant: 'primary', size: 'lg' },
      classNames: byVariant(buttonClasses),
    }),
    // Card: Card.extend({
    //   defaultProps: { variant: 'primary' },
    //   classNames: byVariant(cardClasses),
    // }),
    // Title: Title.extend({
    //   defaultProps: { variant: 'primary' },
    //   classNames: byVariant(titleClasses),
    // }),
  },
});
