import typescript from '@rollup/plugin-typescript'
import dts from 'rollup-plugin-dts'
import { defineConfig } from 'rollup'

export default defineConfig([
  // --------------------------------------------------
  // 1. JS 构建流水线 (ESM / CJS / UMD)
  // --------------------------------------------------
  {
    input: 'src/index.ts',
    output: [
      {
        file: 'dist/index.esm.js',
        format: 'esm',
        sourcemap: true
      },
      {
        file: 'dist/index.cjs.js',
        format: 'cjs',
        sourcemap: true,
        exports: 'auto'
      },
      {
        file: 'dist/index.umd.js',
        format: 'umd',
        name: 'unescapeNext',
        sourcemap: true
      }
    ],
    plugins: [typescript()]
  },

  // --------------------------------------------------
  // 2. d.ts 构建流水线（⚠️ 必须单独一条）
  // --------------------------------------------------
  {
    input: 'src/index.ts',
    output: {
      file: 'dist/index.d.ts', // ✔️ Rollup v4 要求明确 file 或 dir
      format: 'es'
    },
    plugins: [
      dts()
    ]
  }
])
