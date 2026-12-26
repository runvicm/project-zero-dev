import { Group, Button, CopyButton } from '@mantine/core';
import { IconCopy, IconDownload } from '@tabler/icons-react';

export default function PhraseActions({ phrase }: { phrase: string }) {
  const handleDownload = () => {
    const url = URL.createObjectURL(new Blob([phrase], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'phrase.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Group gap="xs" grow>
      <CopyButton value={phrase} timeout={2000}>
        {({ copied, copy }) => (
          <Button
            variant={copied ? 'copied' : 'copy'}
            size="xs"
            onClick={copy}
            leftSection={<IconCopy size={14} />}
          >
            {copied ? 'Copied!' : 'Copy phrase'}
          </Button>
        )}
      </CopyButton>

      <Button
        variant="download"
        size="xs"
        onClick={handleDownload}
        leftSection={<IconDownload size={14} />}
      >
        Download
      </Button>
    </Group>
  );
}
