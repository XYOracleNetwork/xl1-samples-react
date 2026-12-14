import type { AlertProps } from '@mui/material'
import {
  Alert,
  AlertTitle,
  Button,
  Link,
  List,
  ListItem,
  Stack,
} from '@mui/material'

import type { CollapsableAlertProps } from './CollapsibleAlert.tsx'
import { CollapsibleAlert } from './CollapsibleAlert.tsx'

const InstallWalletAlert: React.FC<AlertProps> = (props) => {
  return (
    <Alert severity="error" {...props}>
      <AlertTitle>Missing XYO Layer One Wallet</AlertTitle>
      Grab the
      {' '}
      <Link href="https://chromewebstore.google.com/detail/xl1-wallet/fblbagcjeigmhakkfgjpdlcapcgmcfbm" target="_blank">wallet</Link>
      {' '}
      from the chrome web store to use this site.
      <Stack sx={{ alignItems: 'start', mt: 1 }}>
        <Button variant="contained" onClick={() => location.reload()}>Refresh</Button>
      </Stack>
    </Alert>
  )
}

const WalletInstalledAlert: React.FC<AlertProps> = (props) => {
  return (
    <Alert severity="success" {...props}>
      <AlertTitle>XYO Layer One Wallet Detected</AlertTitle>
    </Alert>
  )
}

const WalletSetupAlert: React.FC<CollapsableAlertProps> = (props) => {
  return (
    <CollapsibleAlert alertTitle="Wallet Setup Required" severity="info" {...props}>
      Once the wallet is installed:
      <List>
        <ListItem>
          • Open the XYO Layer One Wallet extension in your browser toolbar.
        </ListItem>
        <ListItem>
          • Setup a password.
        </ListItem>
        <ListItem>
          • Select 'Import Existing Wallet'.
        </ListItem>
        <ListItem>
          • Paste the seed phrase from the local producer CLI output.
        </ListItem>
        <ListItem>
          • Change the network switcher in the upper left-hand corner to 'Local'.
        </ListItem>
      </List>
    </CollapsibleAlert>
  )
}

export const WalletAlerts = {
  NotInstalled: InstallWalletAlert,
  Installed: WalletInstalledAlert,
  Setup: WalletSetupAlert,
}
