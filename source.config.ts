import { defineConfig } from 'fumadocs-mdx/config';

const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: isProd ? undefined : false,
  },
});
