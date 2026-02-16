import { defineConfig, loadEnv } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, import.meta.url, '');

    return {
        define: {
            '.env.AI_KEY': JSON.stringify(env.AI_KEY),
            '.env.AI_URL': JSON.stringify(env.AI_URL),
            '.env.AI_MODEL': JSON.stringify(env.AI_MODEL),
        }
    };
});
