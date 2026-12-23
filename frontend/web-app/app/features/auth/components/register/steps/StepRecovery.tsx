import {
  Alert,
  Box,
  Button,
  Checkbox,
  Group,
  Stack,
  Text,
} from '@mantine/core';
import type { UseFormReturnType } from '@mantine/form';
import type { RegisterProps } from '~/features/auth/types';
import classes from '../../shared/AuthForm.module.css';
import PhraseActions from './PhraseActions';

export default function StepRecovery({
  form,
}: {
  form: UseFormReturnType<RegisterProps>;
}) {
  return (
    <Stack gap="sm">
      <Text fw={500}>Your recovery phrase</Text>
      <Text size="sm" c="dimmed">
        These words are the only way back into your account if you forget your
        password.
      </Text>

      <Box
        p="md"
        bg="var(--paper-2)"
        style={{
          border: '1px dashed var(--line)',
          borderRadius: 'var(--mantine-radius-md)',
        }}
      >
        <Text
          ff="monospace"
          fz="lg"
          fw={700}
          ta="center"
          style={{ wordBreak: 'break-word' }}
        >
          {form.values.pass_phrase}
        </Text>
      </Box>

      {form.values.pass_phrase && (
        <PhraseActions phrase={form.values.pass_phrase} />
      )}

      <Alert
        variant="light"
        title="Write this down now"
        bg="var(--danger-wash)"
      >
        Keep it somewhere safe. If you lose it, you lose the account, and we
        can't recover it.
        <br />
        <br />
        Tips: You can save this to your password manager.
      </Alert>

      <Checkbox
        classNames={{
          input: classes.input,
          label: classes.label,
        }}
        label="I've written it down and saved it"
        {...form.getInputProps('saved', { type: 'checkbox' })}
      />
    </Stack>
  );
}
