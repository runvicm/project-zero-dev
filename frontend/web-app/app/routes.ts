import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes';

export default [
  layout('routes/auth/auth-layout.tsx', [
    index('routes/auth/login.tsx'),
    // route('register', 'routes/auth/register.tsx'),
  ]),
] satisfies RouteConfig;
