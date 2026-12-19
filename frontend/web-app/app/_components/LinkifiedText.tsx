import { Anchor } from '@mantine/core';

const URL_REGEX = /(https?:\/\/[^\s]+)/g;

export function LinkifiedText({ text }: { text: string }) {
  const parts = text.split(URL_REGEX);

  return (
    <>
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <Anchor
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            inherit
          >
            {part}
          </Anchor>
        ) : (
          part
        )
      )}
    </>
  );
}
