// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.new/config
export default defineConfig({
  site: 'https://www.earir.com',
  build: {
    // preserve: 输出文件与 src/pages 结构一致
    //   src/pages/index.astro        -> /index.html        (网址 /)
    //   src/pages/life/index.astro   -> /life/index.html   (网址 /life/)
    //   src/pages/posts/[slug].astro -> /posts/<slug>.html (网址不变)
    format: 'preserve',
  },
});
