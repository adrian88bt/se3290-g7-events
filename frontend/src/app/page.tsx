import AppBar from '@mui/material/AppBar';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

import HealthStatus from '@/components/HealthStatus';
import { ISU } from '@/theme/theme';

export default function HomePage() {
  return (
    <>
      {/* Gold as a non-text accent on cardinal (3.42:1 passes the 3:1 non-text rule). */}
      <AppBar position="static" color="primary" elevation={0} sx={{ borderBottom: `4px solid ${ISU.gold}` }}>
        <Toolbar>
          <Typography variant="h6" component="span">
            ISU Org Events
          </Typography>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          ISU Organization Events &amp; Recognition Platform
        </Typography>
        <Typography sx={{ mb: 2 }}>
          Foundation build. Feature work follows the SRS and the WBS in <code>docs/</code>.
        </Typography>
        <HealthStatus />
      </Container>
    </>
  );
}
