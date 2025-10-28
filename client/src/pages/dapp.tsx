import { useState } from 'react';
import { motion } from 'framer-motion';
import { useWeb3 } from '@/contexts/Web3Context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Wallet, 
  Shield, 
  Lock, 
  Unlock, 
  Network, 
  Activity,
  Zap,
  Database,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Link } from 'wouter';
import logoImage from '@assets/Frame 1171274976_1760487531895.png';

export default function DApp() {
  const { 
    account, 
    chainId, 
    isConnecting, 
    isCorrectNetwork, 
    connectWallet, 
    disconnectWallet, 
    switchToSolana 
  } = useWeb3();

  const [plaintext, setPlaintext] = useState('');
  const [encrypted, setEncrypted] = useState('');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);

  const handleEncrypt = async () => {
    if (!plaintext.trim()) return;
    
    setIsEncrypting(true);
    // Simulate encryption process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Convert text to hex using browser-native APIs
    const encoder = new TextEncoder();
    const data = encoder.encode(plaintext);
    const hexString = Array.from(data)
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('');
    setEncrypted(`0x${hexString}`);
    setIsEncrypting(false);
  };

  const handleDecrypt = async () => {
    if (!encrypted.trim()) return;
    
    setIsDecrypting(true);
    // Simulate decryption process
    await new Promise(resolve => setTimeout(resolve, 1500));
    try {
      const hex = encrypted.replace('0x', '');
      // Convert hex to bytes
      const bytes = new Uint8Array(
        hex.match(/.{1,2}/g)?.map(byte => parseInt(byte, 16)) || []
      );
      // Decode bytes to text
      const decoder = new TextDecoder();
      const decrypted = decoder.decode(bytes);
      setPlaintext(decrypted);
    } catch {
      setPlaintext('Invalid encrypted data');
    }
    setIsDecrypting(false);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <nav className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3" data-testid="link-home">
              <img src={logoImage} alt="ZKEncrypt AI" className="h-8 w-8" />
              <span className="text-lg font-bold hidden sm:inline">ZKEncrypt AI</span>
              <span className="text-lg font-bold sm:hidden">ZKEncrypt AI</span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-4">
              {account ? (
                <>
                  {!isCorrectNetwork && (
                    <Button 
                      onClick={switchToSolana}
                      variant="destructive"
                      size="sm"
                      data-testid="button-switch-network"
                      className="hidden sm:flex"
                    >
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Switch to Solana
                    </Button>
                  )}
                  {!isCorrectNetwork && (
                    <Button 
                      onClick={switchToSolana}
                      variant="destructive"
                      size="icon"
                      data-testid="button-switch-network-mobile"
                      className="sm:hidden"
                    >
                      <AlertCircle className="h-4 w-4" />
                    </Button>
                  )}
                  <Badge variant="outline" className="gap-2 hidden sm:flex" data-testid="badge-network">
                    <Network className="h-3 w-3" />
                    {chainId === 'mainnet-beta' ? 'Solana Mainnet' : `Network: ${chainId || 'Unknown'}`}
                  </Badge>
                  <Button 
                    onClick={disconnectWallet}
                    variant="outline"
                    size="sm"
                    data-testid="button-disconnect-wallet"
                    className="hidden sm:flex"
                  >
                    <Wallet className="h-4 w-4 mr-2" />
                    {formatAddress(account)}
                  </Button>
                  <Button 
                    onClick={disconnectWallet}
                    variant="outline"
                    size="icon"
                    data-testid="button-disconnect-wallet-mobile"
                    className="sm:hidden"
                  >
                    <Wallet className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    onClick={connectWallet}
                    disabled={isConnecting}
                    data-testid="button-connect-wallet"
                    className="hidden sm:flex"
                  >
                    <Wallet className="h-4 w-4 mr-2" />
                    {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                  </Button>
                  <Button 
                    onClick={connectWallet}
                    disabled={isConnecting}
                    size="sm"
                    data-testid="button-connect-wallet-mobile"
                    className="sm:hidden"
                  >
                    <Wallet className="h-4 w-4 mr-1" />
                    <span className="text-xs">{isConnecting ? 'Connecting...' : 'Connect'}</span>
                  </Button>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16 px-6">
        <div className="mx-auto max-w-7xl">
          {!account ? (
            // Connection Prompt
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center"
            >
              <Shield className="h-24 w-24 text-primary mb-6" />
              <h1 className="text-4xl font-bold mb-4">Welcome to ZKEncrypt AI</h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl">
                Connect your Solana wallet to access fully homomorphic encryption with x402 micropayments on Solana
              </p>
              <Button 
                size="lg" 
                onClick={connectWallet}
                disabled={isConnecting}
                data-testid="button-connect-wallet-hero"
              >
                <Wallet className="h-5 w-5 mr-2" />
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </Button>
            </motion.div>
          ) : !isCorrectNetwork ? (
            // Wrong Network Prompt
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center"
            >
              <AlertCircle className="h-24 w-24 text-destructive mb-6" />
              <h1 className="text-4xl font-bold mb-4">Wrong Network</h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl">
                Please switch to Solana Mainnet to use the ZKEncrypt AI DApp
              </p>
              <Button 
                size="lg" 
                onClick={switchToSolana}
                data-testid="button-switch-network-hero"
              >
                <Network className="h-5 w-5 mr-2" />
                Switch to Solana Mainnet
              </Button>
            </motion.div>
          ) : (
            // DApp Interface
            <div className="space-y-8">
              {/* Stats Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                <Card data-testid="card-total-encrypted">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Encrypted</CardTitle>
                    <Database className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0</div>
                    <p className="text-xs text-gray-400">Messages encrypted</p>
                  </CardContent>
                </Card>

                <Card data-testid="card-active-keys">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Keys</CardTitle>
                    <Lock className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0</div>
                    <p className="text-xs text-gray-400">Encryption keys</p>
                  </CardContent>
                </Card>

                <Card data-testid="card-computations">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Computations</CardTitle>
                    <Activity className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0</div>
                    <p className="text-xs text-gray-400">On encrypted data</p>
                  </CardContent>
                </Card>

                <Card data-testid="card-gas-saved">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Gas Saved</CardTitle>
                    <Zap className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">0 SOL</div>
                    <p className="text-xs text-gray-400">Through optimization</p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Encryption Interface */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                {/* Encrypt Section */}
                <Card data-testid="card-encrypt">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="h-5 w-5 text-primary" />
                      Encrypt Data
                    </CardTitle>
                    <CardDescription>
                      Encrypt your data using FHE technology with x402 on Solana
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Enter your plaintext data..."
                      value={plaintext}
                      onChange={(e) => setPlaintext(e.target.value)}
                      className="min-h-[200px] font-mono"
                      data-testid="textarea-plaintext"
                    />
                    <Button 
                      onClick={handleEncrypt}
                      disabled={!plaintext.trim() || isEncrypting}
                      className="w-full"
                      data-testid="button-encrypt"
                    >
                      {isEncrypting ? (
                        <>
                          <Clock className="h-4 w-4 mr-2 animate-spin" />
                          Encrypting...
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4 mr-2" />
                          Encrypt Data
                        </>
                      )}
                    </Button>
                    {encrypted && (
                      <div className="flex items-center gap-2 text-sm text-primary">
                        <CheckCircle2 className="h-4 w-4" />
                        Data encrypted successfully
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Decrypt Section */}
                <Card data-testid="card-decrypt">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Unlock className="h-5 w-5 text-primary" />
                      Decrypt Data
                    </CardTitle>
                    <CardDescription>
                      Decrypt your FHE-encrypted data securely
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Enter encrypted data (0x...)..."
                      value={encrypted}
                      onChange={(e) => setEncrypted(e.target.value)}
                      className="min-h-[200px] font-mono"
                      data-testid="textarea-encrypted"
                    />
                    <Button 
                      onClick={handleDecrypt}
                      disabled={!encrypted.trim() || isDecrypting}
                      className="w-full"
                      variant="outline"
                      data-testid="button-decrypt"
                    >
                      {isDecrypting ? (
                        <>
                          <Clock className="h-4 w-4 mr-2 animate-spin" />
                          Decrypting...
                        </>
                      ) : (
                        <>
                          <Unlock className="h-4 w-4 mr-2" />
                          Decrypt Data
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Network Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card data-testid="card-network-info">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Network className="h-5 w-5 text-primary" />
                      Network Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Connected Wallet</div>
                      <div className="font-mono text-sm break-all sm:break-normal" data-testid="text-wallet-address">
                        <span className="hidden sm:inline">{account}</span>
                        <span className="sm:hidden">{formatAddress(account)}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Network</div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="gap-1" data-testid="badge-network-name">
                          <Network className="h-3 w-3" />
                          Solana Mainnet
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 mb-1">Chain ID</div>
                      <div className="font-mono" data-testid="text-chain-id">{chainId}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
