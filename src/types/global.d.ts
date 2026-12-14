import type { XyoGlobal } from '@xyo-network/xl1-react-client-sdk'

export declare global {
  interface Window {
    xyo: XyoGlobal
  }

  var xyo: XyoGlobal
}
