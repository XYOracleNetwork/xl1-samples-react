import type { XyConfig } from '@ariestools/toolchain'

const config: XyConfig = {
  commands: {
    deplint: {
      packages: {
        '@emotion/styled': { placement: 'dev', presence: 'allowed' },
      },
    },
  },
}

export default config
