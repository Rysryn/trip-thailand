import React from 'react';
import { TripProvider } from './context/TripContext';
import { AppShell } from './components/shell/AppShell';
import { useRoute } from './router';
import { TripScreen } from './screens/TripScreen';
import { DaysScreen } from './screens/DaysScreen';
import { MapScreen } from './screens/MapScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { MoreScreen } from './screens/MoreScreen';

const Screen: React.FC = () => {
  const { section } = useRoute();
  switch (section) {
    case 'days': return <DaysScreen />;
    case 'map': return <MapScreen />;
    case 'explore': return <ExploreScreen />;
    case 'more': return <MoreScreen />;
    default: return <TripScreen />;
  }
};

export const App: React.FC = () => (
  <TripProvider>
    <AppShell>
      <Screen />
    </AppShell>
  </TripProvider>
);

export default App;
