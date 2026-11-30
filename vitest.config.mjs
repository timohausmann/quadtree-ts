import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'node',
        globals: true,
        include: ['**/*.{test,spec}.?(c|m)[jt]s?(x)', '**/__tests__/**/*.[jt]s?(x)'],
    },
});
