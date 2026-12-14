import { recommendedConfig } from '@ariestools/eslint-config-react-flat'
import type { Linter } from 'eslint'

const config: Linter.Config[] = [
  {
    ignores: [
      '.yarn',
      '**/dist',
      '**/build',
      'scripts',
      'node_modules',
      '*.cjs',
      '*.mjs',
    ],
  },
  ...recommendedConfig({ tier: 2, isTypeChecked: false }),
]

export default config
