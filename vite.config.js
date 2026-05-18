import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import babel from '@rollup/plugin-babel'

const root = import.meta.dirname

export default defineConfig({
  publicDir: false,
  plugins: [
    react(),
    dts({
      outDirs: 'dist/es',
      entryRoot: 'src',
      strictOutput: true,
      tsconfigPath: './tsconfig.json',
      include: ['src/**/*.ts', 'src/**/*.tsx'],
      copyDtsFiles: true,
    }),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    target: 'es2015',
    lib: {
      entry: resolve(root, 'src/index.ts'),
      name: 'ReactComponentLib',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        if (format === 'es') return 'es/index.js'
        if (format === 'cjs') return 'lib/index.cjs'
        if (format === 'umd') return 'umd/index.umd.cjs'
        return `${format}/index`
      },
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      plugins: [
        babel({
          babelHelpers: 'bundled',
          extensions: ['.js', '.mjs', '.ts', '.tsx'],
          exclude: [/node_modules/],
        }),
      ],
      output: {
        exports: 'named',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime',
        },
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? assetInfo.name ?? ''
          if (name.endsWith('.css')) return 'style/index.css'
          return 'assets/[name][extname]'
        },
      },
    },
  },
})
