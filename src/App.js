import Routes from 'routes';
import ThemeCustomization from 'themes';
import ScrollTop from 'components/ScrollTop';
import TokenRefreshProvider from 'configs/tokenRefreshing';

const App = () => (
  <ThemeCustomization>
    <ScrollTop>
      <TokenRefreshProvider>
        <Routes />
      </TokenRefreshProvider>
    </ScrollTop>
  </ThemeCustomization>
);

export default App;
