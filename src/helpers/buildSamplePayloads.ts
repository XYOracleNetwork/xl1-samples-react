import { type Id, IdSchema } from '@xyo-network/sdk-protocol/id-payload-plugin'
import { PayloadBuilder } from '@xyo-network/sdk-protocol/payload-builder'
import { type HashPayload, HashSchema } from '@xyo-network/xl1-protocol'

export const buildSamplePayloads = async () => {
  // Data to store off-chain
  const offChainPayloads: Id[] = [0, 1].map(index => ({
    schema: IdSchema,
    salt: `Hello from Sample ${index} - ${new Date().toISOString()}`,
  }))

  // build a hash payload with the hash of the off-chain payload
  const hashPayloads: HashPayload[] = await Promise.all([0, 1].map(async index => ({
    schema: HashSchema,
    hash: await PayloadBuilder.hash(offChainPayloads[index]),
  })))
  return { offChainPayloads, hashPayloads }
}
