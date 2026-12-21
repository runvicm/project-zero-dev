import {
  Anchor,
  Box,
  Button,
  Card,
  Checkbox,
  Divider,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { AUTH_TEXT } from '../../text';
import classes from '../shared/AuthForm.module.css';
import { Link } from 'react-router';

export default function LoginForm() {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
      remember: false,
    },

    validate: {
      username: (value) => (!value ? AUTH_TEXT.login.username.error : null),
      password: (value) => (!value ? AUTH_TEXT.login.password.error : null),
    },
  });

  async function handleLogin() {
    if (form.validate().hasErrors) return;
  }

  return (
    <Box className={classes.box}>
      <Card className={classes.auth}>
        <Card.Section className={classes.header} withBorder inheritPadding>
          <Title order={3}>{AUTH_TEXT.login.title}</Title>
          <Text span>{AUTH_TEXT.login.subtitle}</Text>
        </Card.Section>

        <Box className={classes.formbox}>
          <form onSubmit={form.onSubmit(handleLogin)}>
            <Stack>
              <TextInput
                classNames={{
                  input: classes.input,
                  label: classes.label,
                  error: classes.error,
                }}
                size="md"
                label={AUTH_TEXT.login.username.label}
                placeholder={AUTH_TEXT.login.username.placeholder}
                key={form.key('username')}
                {...form.getInputProps('username')}
              />

              <PasswordInput
                classNames={{
                  input: classes.input,
                  label: classes.label,
                  error: classes.error,
                }}
                size="md"
                label={AUTH_TEXT.login.password.label}
                placeholder={AUTH_TEXT.login.password.placeholder}
                key={form.key('password')}
                {...form.getInputProps('password')}
              />

              <Checkbox
                classNames={{
                  input: classes.input,
                  label: classes.label,
                }}
                label={AUTH_TEXT.login.remember.label}
                key={form.key('remember')}
                {...form.getInputProps('remember', { type: 'checkbox' })}
              />

              <Button type="submit">{AUTH_TEXT.login.buttonLabel}</Button>
            </Stack>
          </form>

          <Divider
            label="or"
            labelPosition="center"
            className={classes.divider}
          />

          <Text className={classes.registerText}>
            {AUTH_TEXT.signupPrompt.message}
            <Anchor
              component={Link}
              to="/register"
              className={classes.registerLink}
            >
              {AUTH_TEXT.signupPrompt.label}
            </Anchor>
          </Text>

          <Text className={classes.demoNote}>
            {AUTH_TEXT.signupPrompt.warning}
          </Text>
        </Box>
      </Card>
    </Box>
  );
}
