import { defineConfig } from 'taze';

export default defineConfig({
  force: true,
  write: true,
  includeLocked: true,
  mode: 'latest',
  packageMode: {
    typescript: 'minor',
  },
});
