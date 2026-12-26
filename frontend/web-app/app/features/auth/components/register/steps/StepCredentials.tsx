import {
  Group,
  PasswordInput,
  Progress,
  Stack,
  TextInput,
} from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { RegisterProps } from '~/features/auth/types';
import classes from '../../shared/AuthForm.module.css';
import { AUTH_TEXT } from '~/features/auth/text';
import { getStrength, getStrengthColor } from './password.utils';

export function StepCredentials({
  form,
}: {
  form: UseFormReturnType<RegisterProps>;
}) {
  const value = form.values.password;
  const strength = getStrength(value);
  const color = getStrengthColor(strength);

  return (
    <Stack gap="sm">
      <TextInput
        classNames={{
          input: classes.input,
          label: classes.label,
        }}
        withAsterisk
        label={AUTH_TEXT.register.username.label}
        description={AUTH_TEXT.register.username.description}
        placeholder={AUTH_TEXT.register.username.placeholder}
        {...form.getInputProps('username')}
      />

      <PasswordInput
        classNames={{
          input: classes.input,
          label: classes.label,
        }}
        withAsterisk
        label={AUTH_TEXT.register.password.label}
        description={AUTH_TEXT.register.password.description}
        {...form.getInputProps('password')}
      />

      {/* Password Progress bar */}
      <Group grow gap={5}>
        <Progress
          size="xs"
          color={color}
          transitionDuration={0}
          value={value.length >= 8 ? 100 : 0}
        />
        <Progress
          size="xs"
          color={color}
          transitionDuration={0}
          value={strength < 50 ? 0 : 100}
        />
        <Progress
          size="xs"
          color={color}
          transitionDuration={0}
          value={strength < 75 ? 0 : 100}
        />
        <Progress
          size="xs"
          color={color}
          transitionDuration={0}
          value={strength < 100 ? 0 : 100}
        />
      </Group>

      <PasswordInput
        classNames={{
          input: classes.input,
          label: classes.label,
        }}
        withAsterisk
        label={AUTH_TEXT.register.password_confirmation.label}
        description={AUTH_TEXT.register.password_confirmation.description}
        {...form.getInputProps('password_confirmation')}
      />
    </Stack>
  );
}
