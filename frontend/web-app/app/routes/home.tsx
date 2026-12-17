import { env } from 'cloudflare:workers';

import type { Route } from './+types/home';
import { Welcome } from '../welcome/welcome';
import { Button } from '@mantine/core';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'New React Router App' },
    { name: 'description', content: 'Welcome to React Router!' },
  ];
}

export function loader() {
  return { message: env.VALUE_FROM_CLOUDFLARE };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <Welcome message={loaderData.message} />
      <Button m="md" c="blue">
        It works
      </Button>
    </>
  );
}
