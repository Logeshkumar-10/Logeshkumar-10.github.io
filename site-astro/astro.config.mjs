import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://logeshkumar.roamtrail.in',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  redirects: { '/writing/an-al-assisted-workflow-for-real-business-reporting-beyond/': '/writing/an-ai-assisted-workflow-for-real-business-reporting-beyond/' },
});
