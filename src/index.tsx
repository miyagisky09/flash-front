import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { WagmiConfig, configureChains, createClient, mainnet } from 'wagmi';
import { WalletConnectConnector } from "wagmi/connectors/walletConnect";
import { publicProvider } from "wagmi/providers/public";
import { MetaMaskConnector } from "wagmi/connectors/metaMask";
import { LoadingProvider } from './LoadingContext';
// import { polygon, polygonMumbai } from "wagmi/chains";

const { provider } = configureChains([mainnet], [publicProvider()]);
const WALLET_CONNECT_PROJECT_ID = "3f930f8e56336b44761655d8a270144c";

const client = createClient({
  autoConnect: true,
  provider,
  connectors: [
    new WalletConnectConnector({
      chains: [mainnet],
      options: {
        projectId: WALLET_CONNECT_PROJECT_ID,
        showQrModal: true,
      },
    }),
    new MetaMaskConnector({
      chains: [mainnet],
    }),
  ],
});

// const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
// root.render(
// 	<React.StrictMode>
// 		<App />
// 	</React.StrictMode>
// );

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Suspense fallback="...">
    <React.StrictMode>
      <WagmiConfig client={client}>
        <LoadingProvider>
          <App />
        </LoadingProvider>
      </WagmiConfig>
    </React.StrictMode>
  </Suspense>
);
