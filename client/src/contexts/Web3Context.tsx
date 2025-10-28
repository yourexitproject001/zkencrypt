import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Web3ContextType {
  account: string | null;
  signer: any | null;
  provider: any | null;
  chainId: string | null;
  isConnecting: boolean;
  isCorrectNetwork: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchToSolana: () => Promise<void>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export function Web3Provider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<string | null>(null);
  const [signer, setSigner] = useState<any | null>(null);
  const [provider, setProvider] = useState<any | null>(null);
  const [chainId, setChainId] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const isCorrectNetwork = chainId === 'mainnet-beta'; // Solana Mainnet

  const connectWallet = async () => {
    // Check for Solana wallet (Phantom, Solflare, etc.)
    if (!window.solana) {
      alert('Please install a Solana wallet (Phantom, Solflare) to use this DApp');
      return;
    }

    try {
      setIsConnecting(true);
      const response = await window.solana.connect();
      const publicKey = response.publicKey.toString();
      
      setProvider(window.solana);
      setSigner(window.solana);
      setAccount(publicKey);
      setChainId('mainnet-beta');
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = async () => {
    if (window.solana) {
      await window.solana.disconnect();
    }
    setAccount(null);
    setSigner(null);
    setProvider(null);
    setChainId(null);
  };

  const switchToSolana = async () => {
    // Solana wallets typically don't need network switching in the same way as EVM
    // This function exists for API compatibility
    if (!window.solana) {
      alert('Please install a Solana wallet to use this DApp');
      return;
    }
  };

  useEffect(() => {
    if (!window.solana) return;

    const handleAccountChanged = (publicKey: any) => {
      if (publicKey) {
        setAccount(publicKey.toString());
      } else {
        disconnectWallet();
      }
    };

    window.solana.on('accountChanged', handleAccountChanged);
    window.solana.on('disconnect', disconnectWallet);

    return () => {
      window.solana.removeListener('accountChanged', handleAccountChanged);
      window.solana.removeListener('disconnect', disconnectWallet);
    };
  }, []);

  return (
    <Web3Context.Provider
      value={{
        account,
        signer,
        provider,
        chainId,
        isConnecting,
        isCorrectNetwork,
        connectWallet,
        disconnectWallet,
        switchToSolana,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
}

declare global {
  interface Window {
    solana?: any;
  }
}
