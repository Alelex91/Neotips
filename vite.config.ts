
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ✅ GitHub Pages: imposta automaticamente /<repo>/ come base durante la build in Actions.
// In locale resta '/'
export default defineConfig(() => {
  const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
  const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
  const base = isGithubActions && repoName ? `/${repoName}/` : '/';

  return {
    plugins: [react()],
    base,
    build: {
      outDir: 'dist',
    },
  };
});
