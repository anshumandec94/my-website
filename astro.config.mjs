// @ts-check
import { defineConfig } from 'astro/config';
import orgMode from '@orgajs/astro';

// https://astro.build/config
export default defineConfig({
    integrations: [orgMode()], //intercepts and compiles .org files into pages
});

