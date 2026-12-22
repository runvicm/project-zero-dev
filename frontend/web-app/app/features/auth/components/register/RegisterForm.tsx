import { Box, Button, Card, Group, Stepper, Text, Title } from '@mantine/core';
import { AUTH_TEXT } from '../../text';
import classes from '../shared/AuthForm.module.css';
import { useState } from 'react';
import { StepCredentials } from './steps/StepCredentials';
import { useForm } from '@mantine/form';
import type { RegisterProps } from '../../types';
import StepRecovery from './steps/StepRecovery';

export default function RegisterForm() {
  const [active, setActive] = useState(0);

  const form = useForm<RegisterProps>({
    initialValues: {
      // step 1 - Credentials
      username: '',
      password: '',
      password_confirmation: '',
      // step 2 - Recovery
      pass_phrase: 'wwwwwwww wwwwwwww wwwwwwww',
      saved: false,
    },

    // Frontend validation
    validate: (value) => {
      // Step 1 - Credentials
      if (active === 0) {
        return {
          username: /[A-Z]/.test(value.username)
            ? AUTH_TEXT.register.errors.usernameUppercase
            : /^[a-z0-9_]{3,20}$/.test(value.username)
              ? null
              : AUTH_TEXT.register.errors.usernameFormat,
          password:
            value.password.length >= 8
              ? null
              : AUTH_TEXT.register.errors.passwordLength,
          password_confirmation:
            value.password_confirmation === value.password
              ? null
              : AUTH_TEXT.register.errors.passwordMismatch,
        };
      }

      // Step 2 - Recovery
      return {
        saved: value.saved ? null : AUTH_TEXT.register.errors.recoveryNotSaved,
      };
    },
  });

  // Handle form nest step
  async function handleNext() {
    if (form.validate().hasErrors) return;

    if (active === 0) {
      // const ok = await handleCredentials();
      // if (!ok) return;

      setActive(1);
    } else {
      // await handleSubmit();
    }
  }

  return (
    <Box className={classes.box}>
      <Card className={classes.auth}>
        <Card.Section className={classes.header} withBorder inheritPadding>
          <Title order={3}>{AUTH_TEXT.register.title}</Title>
          <Text span>{AUTH_TEXT.register.subtitle}</Text>
        </Card.Section>

        <Box className={classes.formbox}>
          <Stepper active={active} size="xs" mb="lg">
            <Stepper.Step label="Credential" />
            <Stepper.Step label="Recovery" />
          </Stepper>

          {active === 0 && <StepCredentials form={form} />}
          {active === 1 && <StepRecovery form={form} />}

          <Group grow mt="lg">
            {active > 0 && (
              <Button variant="back" onClick={() => setActive(active - 1)}>
                {AUTH_TEXT.register.buttonLabel.back}
              </Button>
            )}
            <Button onClick={handleNext}>
              {active === 1
                ? AUTH_TEXT.register.buttonLabel.submit
                : AUTH_TEXT.register.buttonLabel.next}
            </Button>
          </Group>
        </Box>
      </Card>
    </Box>
  );
}
