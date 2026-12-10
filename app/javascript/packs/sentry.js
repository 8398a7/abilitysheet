import { init } from '@sentry/browser';

init({
  dsn: process.env.SENTRY_JS_DSN,
  environment: process.env.NODE_ENV,
  release: process.env.RELEASE,
});
