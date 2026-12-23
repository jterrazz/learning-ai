import { docs } from '@jterrazz/documentation/config';
import { defineConfig } from '@jterrazz/typescript/config';

export default defineConfig({
    kind: 'api',
    presets: [docs()],
    docs: { public: true },
    platform: 'node',
});
