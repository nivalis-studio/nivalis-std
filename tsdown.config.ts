import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/{index,http-status,is,time}.ts'],
  platform: 'neutral',
  dts: true,
  exports: true,
  unbundle: true,
});
