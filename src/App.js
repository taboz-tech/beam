import Routes from 'routes';
import ThemeCustomization from 'themes';
import ScrollTop from 'components/ScrollTop';
import TokenRefreshProvider from 'configs/tokenRefreshing';
import { SocketProvider } from 'configs/socket';

const App = () => (
  <ThemeCustomization>
    <ScrollTop>
      <TokenRefreshProvider>
        <SocketProvider>
          <Routes />
        </SocketProvider>
      </TokenRefreshProvider>
    </ScrollTop>
  </ThemeCustomization>
);

export default App;
