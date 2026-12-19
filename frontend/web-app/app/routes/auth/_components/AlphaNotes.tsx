import { Stack, Text } from '@mantine/core';
import { LinkifiedText } from '~/_components/LinkifiedText';
import { SITE_TEXT } from '~/lib/text/sites';

export function AlphaNotes() {
  return (
    <>
      {SITE_TEXT.alpha.notes.map((note) => (
        <li key={note}>
          <LinkifiedText text={note} />
        </li>
      ))}
    </>
  );
}
