import type { Hash } from '@ariestools/sdk'
import {
  Alert,
  type AlertProps,
  AlertTitle,
  Link,
} from '@mui/material'

export interface TxConfirmedAlertProps extends AlertProps {
  hash?: Hash
}

export const TxConfirmedAlert: React.FC<TxConfirmedAlertProps> = ({ hash, ...props }) => {
  return hash
    ? (
        <Alert severity="success" {...props}>
          <AlertTitle>Transaction successfully confirmed!</AlertTitle>
          See your local
          {' '}
          <Link href={`https://explore.xyo.network/xl1/local/transaction/${hash}`} target="_blank">transaction</Link>
          {' '}
          through our Blockchain Explorer.
          {' '}
        </Alert>
      )
    : null
}
