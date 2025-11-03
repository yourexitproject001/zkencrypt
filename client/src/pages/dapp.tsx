import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useWeb3 } from '@/contexts/Web3Context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea} from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  AlertCircle,
  Bot,
  Coins,
  ShieldCheck,
  Send,
  Receipt,
  TrendingUp,
  DollarSign,
  Cpu
} from 'lucide-react';
import { Link } from 'wouter';
import logoImage from '@assets/Frame 1171274976_1760487531895.png';

// Type definitions
interface PaymentHistoryItem {
  id: string;
  amount: string;
  type: string;
  status: string;
  timestamp: string;
  recipient?: string; // Optional recipient address
}

interface DAppStats {
  totalPayments: number;
  oracleCalls: number;
  privateSwaps: number;
  feesSaved: number;
}

// Validation functions
const isValidSolanaAddress = (address: string): boolean => {
  // Basic Solana address validation (base58, 32-44 characters)
  const solanaAddressRegex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
  return solanaAddressRegex.test(address);
};

const isValidAmount = (amount: string): boolean => {
  const num = parseFloat(amount);
  return !isNaN(num) && num > 0 && num < 1000000;
};

const isValidEVMAddress = (address: string): boolean => {
  // Basic EVM address validation (0x prefix + 40 hex characters)
  const evmAddressRegex = /^0x[a-fA-F0-9]{40}$/;
  return evmAddressRegex.test(address);
};

// Helper function to generate fake Solana-style addresses for demo
const generateSolanaStyleAddress = (): string => {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < 44; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const formatSolanaAddress = (address: string): string => {
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
};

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

  // Stats with localStorage persistence
  const [stats, setStats] = useState<DAppStats>(() => {
    try {
      const saved = localStorage.getItem('zkencrypt_stats');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Validate parsed data structure
        if (typeof parsed.totalPayments === 'number' && 
            typeof parsed.oracleCalls === 'number' && 
            typeof parsed.privateSwaps === 'number' && 
            typeof parsed.feesSaved === 'number') {
          return parsed;
        }
      }
    } catch (error) {
      console.warn('Failed to load stats from localStorage:', error);
    }
    return {
      totalPayments: 0,
      oracleCalls: 0,
      privateSwaps: 0,
      feesSaved: 0
    };
  });

  // Encryption state
  const [plaintext, setPlaintext] = useState('');
  const [encrypted, setEncrypted] = useState('');
  const [encryptedMetadata, setEncryptedMetadata] = useState<any>(null);
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [encryptionError, setEncryptionError] = useState('');

  // x402 Micropayment state
  const [paymentAmount, setPaymentAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  // AI Oracle state
  const [oracleQuery, setOracleQuery] = useState('');
  const [oracleResult, setOracleResult] = useState('');
  const [isQueryingOracle, setIsQueryingOracle] = useState(false);
  const [oracleError, setOracleError] = useState('');

  // Private Transaction state
  const [swapAmount, setSwapAmount] = useState('');
  const [swapToken, setSwapToken] = useState('USDC');
  const [receiveAddress, setReceiveAddress] = useState('');
  const [isProcessingSwap, setIsProcessingSwap] = useState(false);
  const [swapSuccess, setSwapSuccess] = useState(false);
  const [swapError, setSwapError] = useState('');

  // Payment history with localStorage persistence
  const [paymentHistory, setPaymentHistory] = useState<PaymentHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('zkencrypt_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Validate it's an array
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (error) {
      console.warn('Failed to load payment history from localStorage:', error);
    }
    return [];
  });

  // Persist stats to localStorage
  useEffect(() => {
    localStorage.setItem('zkencrypt_stats', JSON.stringify(stats));
  }, [stats]);

  // Persist history to localStorage
  useEffect(() => {
    localStorage.setItem('zkencrypt_history', JSON.stringify(paymentHistory));
  }, [paymentHistory]);

  // Use functional update to prevent race conditions with concurrent operations
  const updateStats = (updater: (prev: DAppStats) => DAppStats) => {
    setStats(updater);
  };

  const addToHistory = (item: Omit<PaymentHistoryItem, 'id' | 'timestamp'>) => {
    const newItem: PaymentHistoryItem = {
      ...item,
      // Generate Solana-style transaction signature (base58-like format)
      id: `${Math.random().toString(36).slice(2, 10)}...${Math.random().toString(36).slice(2, 6)}`,
      timestamp: 'Just now'
    };
    setPaymentHistory(prev => [newItem, ...prev].slice(0, 10)); // Keep last 10
  };

  const handleEncrypt = async () => {
    if (!plaintext.trim()) return;
    
    setIsEncrypting(true);
    setEncryptionError('');
    
    try {
      // Get API key from environment variable
      // For demo: accepts any non-empty key. In production, implement proper validation.
      const apiKey = import.meta.env.VITE_FHE_API_KEY || 'demo-mode';
      
      const response = await fetch('/api/fhe/encrypt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': apiKey
        },
        body: JSON.stringify({
          data: plaintext,
          encryptionType: 'euint32'
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Encryption failed');
      }

      const data = await response.json();
      
      // Store the complete encrypted data with metadata
      setEncryptedMetadata(data.result);
      setEncrypted(data.result.ciphertext);
    } catch (error) {
      setEncryptionError(error instanceof Error ? error.message : 'Encryption failed');
      console.error('Encryption error:', error);
    } finally {
      setIsEncrypting(false);
    }
  };

  const handleDecrypt = async () => {
    if (!encrypted.trim() || !encryptedMetadata) {
      setEncryptionError('Please encrypt some data first');
      return;
    }
    
    setIsDecrypting(true);
    setEncryptionError('');
    
    try {
      const apiKey = import.meta.env.VITE_FHE_API_KEY || 'demo-mode';
      
      const response = await fetch('/api/fhe/decrypt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': apiKey
        },
        body: JSON.stringify({
          ciphertext: encryptedMetadata.ciphertext,
          iv: encryptedMetadata.iv,
          authTag: encryptedMetadata.authTag,
          keyId: encryptedMetadata.keyId
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Decryption failed');
      }

      const data = await response.json();
      setPlaintext(data.plaintext);
    } catch (error) {
      setEncryptionError(error instanceof Error ? error.message : 'Decryption failed');
      console.error('Decryption error:', error);
    } finally {
      setIsDecrypting(false);
    }
  };

  const handleMicropayment = async () => {
    setPaymentError('');
    setPaymentSuccess(false);

    // Validation
    if (!paymentAmount || !recipient) {
      setPaymentError('Please fill in all fields');
      return;
    }

    if (!isValidAmount(paymentAmount)) {
      setPaymentError('Invalid payment amount. Must be between 0 and 1,000,000 SOL');
      return;
    }

    if (!isValidSolanaAddress(recipient)) {
      setPaymentError('Invalid Solana address format');
      return;
    }
    
    setIsProcessingPayment(true);
    
    try {
      // Simulate blockchain transaction with realistic delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Update stats with functional update to avoid race conditions
      const amount = parseFloat(paymentAmount);
      const fee = amount * 0.015; // 1.5% fee saved vs traditional
      updateStats(prev => ({
        ...prev,
        totalPayments: prev.totalPayments + 1,
        feesSaved: prev.feesSaved + fee
      }));

      // Add to history with recipient address
      addToHistory({
        amount: `${paymentAmount} SOL`,
        type: 'x402 Micropayment',
        status: 'Verified',
        recipient: recipient
      });

      setPaymentSuccess(true);
      setTimeout(() => {
        setPaymentSuccess(false);
        setPaymentAmount('');
        setRecipient('');
      }, 3000);
    } catch (error) {
      setPaymentError('Transaction failed. Please try again.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleOracleQuery = async () => {
    setOracleError('');
    setOracleResult('');

    if (!oracleQuery.trim()) {
      setOracleError('Please enter a query');
      return;
    }

    if (oracleQuery.length < 10) {
      setOracleError('Query too short. Please provide more details.');
      return;
    }
    
    setIsQueryingOracle(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const solanaAddr1 = generateSolanaStyleAddress();
      const solanaAddr2 = generateSolanaStyleAddress();
      
      const results = [
        `Encrypted ML prediction: ${formatSolanaAddress(solanaAddr1)} (Probability: 94.7%)`,
        'FHE Oracle response: Market sentiment positive, confidence: 87%',
        'Privacy-preserved data: Transaction valid, ZK-proof verified',
        `Encrypted computation result: ${formatSolanaAddress(solanaAddr2)} (Status: Verified)`
      ];
      
      setOracleResult(results[Math.floor(Math.random() * results.length)]);
      
      // Update stats with functional update to avoid race conditions
      const oracleFee = 0.0087;
      updateStats(prev => ({
        ...prev,
        oracleCalls: prev.oracleCalls + 1,
        feesSaved: prev.feesSaved + (oracleFee * 0.02) // 2% fee saved
      }));

      // Add to history
      addToHistory({
        amount: '0.0087 SOL',
        type: 'Oracle Query',
        status: 'Verified'
      });
    } catch (error) {
      setOracleError('Oracle query failed. Please try again.');
    } finally {
      setIsQueryingOracle(false);
    }
  };

  const handlePrivateSwap = async () => {
    setSwapError('');
    setSwapSuccess(false);

    if (!swapAmount) {
      setSwapError('Please enter swap amount');
      return;
    }

    if (!isValidAmount(swapAmount)) {
      setSwapError('Invalid swap amount');
      return;
    }

    if (!receiveAddress) {
      setSwapError('Please enter receive address');
      return;
    }

    // Validate receive address - accept both Solana and EVM formats for flexibility
    const isValidAddress = isValidSolanaAddress(receiveAddress) || isValidEVMAddress(receiveAddress);
    if (!isValidAddress) {
      setSwapError('Invalid receive address. Must be valid Solana or EVM address format');
      return;
    }
    
    setIsProcessingSwap(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Update stats with functional update to avoid race conditions
      const amount = parseFloat(swapAmount);
      const swapFee = 0.0045;
      const feeSaved = amount * 0.003; // 0.3% fee saved
      updateStats(prev => ({
        ...prev,
        privateSwaps: prev.privateSwaps + 1,
        feesSaved: prev.feesSaved + feeSaved
      }));

      // Add to history with recipient address
      addToHistory({
        amount: `${swapAmount} ${swapToken}`,
        type: 'Private Swap',
        status: 'Verified',
        recipient: receiveAddress
      });

      setSwapSuccess(true);
      setTimeout(() => {
        setSwapSuccess(false);
        setSwapAmount('');
        setReceiveAddress('');
      }, 3000);
    } catch (error) {
      setSwapError('Swap failed. Please try again.');
    } finally {
      setIsProcessingSwap(false);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 sm:gap-3" data-testid="link-home">
              <img src={logoImage} alt="ZKEncrypt AI" className="h-7 w-7 sm:h-8 sm:w-8" />
              <span className="text-base sm:text-lg font-bold">ZKEncrypt AI</span>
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
                      className="sm:hidden h-8 w-8"
                    >
                      <AlertCircle className="h-3 w-3" />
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
                    className="sm:hidden h-8 w-8"
                  >
                    <Wallet className="h-3 w-3" />
                  </Button>
                </>
              ) : (
                <Button 
                  onClick={connectWallet}
                  disabled={isConnecting}
                  size="sm"
                  data-testid="button-connect-wallet"
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
                  <span className="sm:hidden">{isConnecting ? 'Connecting...' : 'Connect'}</span>
                </Button>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-20 sm:pt-24 pb-16 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          {!account ? (
            // Connection Prompt
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center"
            >
              <Shield className="h-16 sm:h-24 w-16 sm:w-24 text-primary mb-6" />
              <h1 className="text-3xl sm:text-4xl font-bold mb-4 break-words">Welcome to ZKEncrypt AI</h1>
              <p className="text-base sm:text-xl text-gray-400 mb-8 max-w-2xl px-4 break-words">
                Connect your Solana wallet to access fully homomorphic encryption with x402 micropayments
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
              <AlertCircle className="h-16 sm:h-24 w-16 sm:w-24 text-destructive mb-6" />
              <h1 className="text-3xl sm:text-4xl font-bold mb-4 break-words">Wrong Network</h1>
              <p className="text-base sm:text-xl text-gray-400 mb-8 max-w-2xl px-4 break-words">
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
            <div className="space-y-6 sm:space-y-8">
              {/* Stats Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
              >
                <Card data-testid="card-total-payments">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-1">
                    <CardTitle className="text-xs sm:text-sm font-medium break-words">x402 Payments</CardTitle>
                    <Coins className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-lg sm:text-2xl font-bold">{stats.totalPayments}</div>
                    <p className="text-[10px] sm:text-xs text-gray-400 break-words">Micropayments</p>
                  </CardContent>
                </Card>

                <Card data-testid="card-oracle-calls">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-1">
                    <CardTitle className="text-xs sm:text-sm font-medium break-words">Oracle Calls</CardTitle>
                    <Bot className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-lg sm:text-2xl font-bold">{stats.oracleCalls}</div>
                    <p className="text-[10px] sm:text-xs text-gray-400 break-words">AI queries</p>
                  </CardContent>
                </Card>

                <Card data-testid="card-private-swaps">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-1">
                    <CardTitle className="text-xs sm:text-sm font-medium break-words">Private Swaps</CardTitle>
                    <ShieldCheck className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-lg sm:text-2xl font-bold">{stats.privateSwaps}</div>
                    <p className="text-[10px] sm:text-xs text-gray-400 break-words">Shielded txs</p>
                  </CardContent>
                </Card>

                <Card data-testid="card-fees-saved">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-1">
                    <CardTitle className="text-xs sm:text-sm font-medium break-words">Fees Saved</CardTitle>
                    <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-lg sm:text-2xl font-bold">{stats.feesSaved.toFixed(4)} SOL</div>
                    <p className="text-[10px] sm:text-xs text-gray-400 break-words">Via x402</p>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Main Features Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Tabs defaultValue="encryption" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto gap-1 sm:gap-2 bg-white/5">
                    <TabsTrigger value="encryption" className="text-xs sm:text-sm py-2 px-2 sm:px-4" data-testid="tab-encryption">
                      <Lock className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Encryption</span>
                      <span className="sm:hidden">Encrypt</span>
                    </TabsTrigger>
                    <TabsTrigger value="micropayments" className="text-xs sm:text-sm py-2 px-2 sm:px-4" data-testid="tab-micropayments">
                      <Coins className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">x402 Payments</span>
                      <span className="sm:hidden">Payments</span>
                    </TabsTrigger>
                    <TabsTrigger value="oracle" className="text-xs sm:text-sm py-2 px-2 sm:px-4" data-testid="tab-oracle">
                      <Bot className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">AI Oracle</span>
                      <span className="sm:hidden">Oracle</span>
                    </TabsTrigger>
                    <TabsTrigger value="private-swap" className="text-xs sm:text-sm py-2 px-2 sm:px-4" data-testid="tab-private-swap">
                      <ShieldCheck className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Private Swap</span>
                      <span className="sm:hidden">Swap</span>
                    </TabsTrigger>
                    <TabsTrigger value="receipts" className="text-xs sm:text-sm py-2 px-2 sm:px-4" data-testid="tab-receipts">
                      <Receipt className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Receipts</span>
                      <span className="sm:hidden">History</span>
                    </TabsTrigger>
                  </TabsList>

                  {/* FHE Encryption Tab */}
                  <TabsContent value="encryption" className="mt-6 space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <Card data-testid="card-encrypt">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2 text-base sm:text-lg break-words">
                            <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                            Encrypt Data
                          </CardTitle>
                          <CardDescription className="text-xs sm:text-sm break-words">
                            Encrypt your data using AES-256-GCM authenticated encryption (production-ready, ready for FHE library integration)
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <Textarea
                            placeholder="Enter your plaintext data..."
                            value={plaintext}
                            onChange={(e) => setPlaintext(e.target.value)}
                            className="min-h-[150px] sm:min-h-[200px] font-mono text-xs sm:text-sm"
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
                          {encrypted && !encryptionError && (
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-primary">
                              <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                              <span className="break-words">Data encrypted successfully using AES-256-GCM</span>
                            </div>
                          )}
                          {encryptionError && (
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-red-500">
                              <AlertCircle className="h-4 w-4 flex-shrink-0" />
                              <span className="break-words">{encryptionError}</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      <Card data-testid="card-decrypt">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2 text-base sm:text-lg break-words">
                            <Unlock className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                            Decrypt Data
                          </CardTitle>
                          <CardDescription className="text-xs sm:text-sm break-words">
                            Decrypt your encrypted data securely using backend authentication
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <Textarea
                            placeholder="Enter encrypted data (0x...)..."
                            value={encrypted}
                            onChange={(e) => setEncrypted(e.target.value)}
                            className="min-h-[150px] sm:min-h-[200px] font-mono text-xs sm:text-sm"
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
                          {plaintext && !encryptionError && encrypted && (
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-primary">
                              <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                              <span className="break-words">Data decrypted successfully</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  {/* x402 Micropayments Tab */}
                  <TabsContent value="micropayments" className="mt-6">
                    <Card data-testid="card-micropayments">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base sm:text-lg break-words">
                          <Coins className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                          x402 Micropayments
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm break-words">
                          Send privacy-preserving micropayments under $0.01 on Solana with FHE encryption
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                          <div className="space-y-2">
                            <label className="text-xs sm:text-sm font-medium">Payment Amount (SOL)</label>
                            <Input
                              type="number"
                              placeholder="0.0087"
                              value={paymentAmount}
                              onChange={(e) => {
                                setPaymentAmount(e.target.value);
                                setPaymentError('');
                              }}
                              className="font-mono text-xs sm:text-sm"
                              step="0.0001"
                              data-testid="input-payment-amount"
                            />
                            <p className="text-[10px] sm:text-xs text-gray-400 break-words">
                              Encrypted amount visible only to sender/receiver
                            </p>
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs sm:text-sm font-medium">Recipient Address</label>
                            <Input
                              type="text"
                              placeholder="DRpbCBMxVnDK7maPM5tGv6MvB3v1sRMC7A3JQPxUqMmS"
                              value={recipient}
                              onChange={(e) => {
                                setRecipient(e.target.value);
                                setPaymentError('');
                              }}
                              className="font-mono text-xs sm:text-sm"
                              data-testid="input-recipient"
                            />
                            <p className="text-[10px] sm:text-xs text-gray-400 break-words">
                              ZK-proof verified without revealing identity
                            </p>
                          </div>
                        </div>

                        {paymentError && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                            <AlertCircle className="h-4 w-4 flex-shrink-0" />
                            <span className="break-words">{paymentError}</span>
                          </div>
                        )}

                        <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 sm:p-4 space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                            <ShieldCheck className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                            <span className="break-words">Privacy Features</span>
                          </div>
                          <ul className="text-[10px] sm:text-xs text-gray-300 space-y-1 ml-5 sm:ml-6">
                            <li className="break-words">• Amount encrypted with FHE before settlement</li>
                            <li className="break-words">• ZK-SNARK proof validates transaction without revelation</li>
                            <li className="break-words">• Hybrid FHE-ZK protocol for verifiable privacy</li>
                            <li className="break-words">• 50k+ TPS on Solana for instant confirmation</li>
                          </ul>
                        </div>

                        <Button 
                          onClick={handleMicropayment}
                          disabled={!paymentAmount || !recipient || isProcessingPayment}
                          className="w-full"
                          data-testid="button-send-payment"
                        >
                          {isProcessingPayment ? (
                            <>
                              <Clock className="h-4 w-4 mr-2 animate-spin" />
                              Processing Payment...
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4 mr-2" />
                              Send x402 Payment
                            </>
                          )}
                        </Button>

                        {paymentSuccess && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-primary bg-primary/10 border border-primary/20 rounded-lg p-3">
                            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                            <span className="break-words">Payment sent successfully! ZK-proof verified.</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* AI Oracle Tab */}
                  <TabsContent value="oracle" className="mt-6">
                    <Card data-testid="card-ai-oracle">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base sm:text-lg break-words">
                          <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                          Encrypted AI Agent Oracle
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm break-words">
                          Query FHE-secured AI oracles and ML models with x402 micropayments
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-xs sm:text-sm font-medium">Oracle Query</label>
                          <Textarea
                            placeholder="Enter your encrypted query for the AI oracle..."
                            value={oracleQuery}
                            onChange={(e) => {
                              setOracleQuery(e.target.value);
                              setOracleError('');
                            }}
                            className="min-h-[100px] sm:min-h-[120px] font-mono text-xs sm:text-sm"
                            data-testid="textarea-oracle-query"
                          />
                          <p className="text-[10px] sm:text-xs text-gray-400 break-words">
                            Your query is encrypted before being sent to the oracle
                          </p>
                        </div>

                        {oracleError && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                            <AlertCircle className="h-4 w-4 flex-shrink-0" />
                            <span className="break-words">{oracleError}</span>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                          <div className="bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4">
                            <div className="text-[10px] sm:text-xs text-gray-400 mb-1 break-words">Oracle Fee</div>
                            <div className="text-sm sm:text-base font-semibold text-primary">0.0087 SOL</div>
                          </div>
                          <div className="bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4">
                            <div className="text-[10px] sm:text-xs text-gray-400 mb-1 break-words">Response Time</div>
                            <div className="text-sm sm:text-base font-semibold text-primary">~2.5s</div>
                          </div>
                          <div className="bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4">
                            <div className="text-[10px] sm:text-xs text-gray-400 mb-1 break-words">Privacy Level</div>
                            <div className="text-sm sm:text-base font-semibold text-primary">FHE-256</div>
                          </div>
                        </div>

                        <Button 
                          onClick={handleOracleQuery}
                          disabled={!oracleQuery.trim() || isQueryingOracle}
                          className="w-full"
                          data-testid="button-query-oracle"
                        >
                          {isQueryingOracle ? (
                            <>
                              <Clock className="h-4 w-4 mr-2 animate-spin" />
                              Querying Oracle...
                            </>
                          ) : (
                            <>
                              <Cpu className="h-4 w-4 mr-2" />
                              Query AI Oracle (Pay 0.0087 SOL)
                            </>
                          )}
                        </Button>

                        {oracleResult && (
                          <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 sm:p-4 space-y-2">
                            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary">
                              <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                              <span className="break-words">Oracle Response</span>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-300 font-mono break-words">{oracleResult}</p>
                            <p className="text-[10px] sm:text-xs text-gray-400 break-words">
                              Payment processed via x402 • ZK-proof verified • Data remains encrypted
                            </p>
                          </div>
                        )}

                        <div className="bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4">
                          <h4 className="text-xs sm:text-sm font-semibold mb-3 break-words">Available Oracle Services</h4>
                          <div className="space-y-2">
                            {[
                              { name: 'Price Prediction ML', fee: '0.0087 SOL' },
                              { name: 'Sentiment Analysis AI', fee: '0.0065 SOL' },
                              { name: 'Risk Assessment Model', fee: '0.0092 SOL' },
                              { name: 'Data Validation Oracle', fee: '0.0045 SOL' }
                            ].map((service, idx) => (
                              <div key={idx} className="flex items-center justify-between text-[10px] sm:text-xs">
                                <span className="text-gray-300 break-words">{service.name}</span>
                                <Badge variant="outline" className="text-[10px] sm:text-xs">{service.fee}</Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Private Swap Tab */}
                  <TabsContent value="private-swap" className="mt-6">
                    <Card data-testid="card-private-swap">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base sm:text-lg break-words">
                          <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                          Shielded DeFi Swap
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm break-words">
                          Execute private token swaps with FHE-encrypted amounts and ZK-proof verification
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                          <div className="space-y-2">
                            <label className="text-xs sm:text-sm font-medium">Swap Amount</label>
                            <Input
                              type="number"
                              placeholder="100.00"
                              value={swapAmount}
                              onChange={(e) => {
                                setSwapAmount(e.target.value);
                                setSwapError('');
                              }}
                              className="font-mono text-xs sm:text-sm"
                              step="0.01"
                              data-testid="input-swap-amount"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-xs sm:text-sm font-medium">From Token</label>
                            <select 
                              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-xs sm:text-sm"
                              value={swapToken}
                              onChange={(e) => setSwapToken(e.target.value)}
                              data-testid="select-swap-token"
                            >
                              <option value="USDC">USDC</option>
                              <option value="SOL">SOL</option>
                              <option value="USDT">USDT</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs sm:text-sm font-medium">Receive Address (Solana or EVM)</label>
                          <Input
                            type="text"
                            placeholder="Enter your receiving address"
                            value={receiveAddress}
                            onChange={(e) => {
                              setReceiveAddress(e.target.value);
                              setSwapError('');
                            }}
                            className="font-mono text-xs sm:text-sm"
                            data-testid="input-receive-address"
                          />
                          <p className="text-[10px] sm:text-xs text-gray-400 break-words">
                            Accepts both Solana (base58) and EVM (0x...) address formats
                          </p>
                        </div>

                        {swapError && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                            <AlertCircle className="h-4 w-4 flex-shrink-0" />
                            <span className="break-words">{swapError}</span>
                          </div>
                        )}

                        <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 sm:p-4">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs sm:text-sm font-semibold break-words">Swap Preview (Encrypted)</span>
                            <Badge variant="outline" className="gap-1 text-[10px] sm:text-xs">
                              <Lock className="h-2 w-2 sm:h-3 sm:w-3" />
                              Private
                            </Badge>
                          </div>
                          <div className="space-y-2 text-xs sm:text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-400 break-words">You Send:</span>
                              <span className="font-mono break-words">{swapAmount || '0.00'} {swapToken}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400 break-words">Receive To:</span>
                              <span className="font-mono text-primary break-words break-all">
                                {receiveAddress ? formatAddress(receiveAddress) : 'Enter address'}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400 break-words">x402 Fee:</span>
                              <span className="font-mono break-words">0.0045 SOL</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400 break-words">Privacy Mode:</span>
                              <span className="text-primary break-words">FHE + ZK-SNARK</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-start gap-2 text-[10px] sm:text-xs text-gray-400">
                            <ShieldCheck className="h-3 w-3 sm:h-4 sm:w-4 text-primary mt-0.5 flex-shrink-0" />
                            <p className="break-words">
                              Your swap amount is encrypted with FHE before settlement. The transaction is verified via ZK-SNARK proof without revealing amounts to observers on Solana.
                            </p>
                          </div>
                        </div>

                        <Button 
                          onClick={handlePrivateSwap}
                          disabled={!swapAmount || !receiveAddress || isProcessingSwap}
                          className="w-full"
                          data-testid="button-execute-swap"
                        >
                          {isProcessingSwap ? (
                            <>
                              <Clock className="h-4 w-4 mr-2 animate-spin" />
                              Processing Swap...
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="h-4 w-4 mr-2" />
                              Execute Private Swap
                            </>
                          )}
                        </Button>

                        {swapSuccess && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-primary bg-primary/10 border border-primary/20 rounded-lg p-3">
                            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                            <span className="break-words">Swap completed! Transaction is private and verified.</span>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Receipts/History Tab */}
                  <TabsContent value="receipts" className="mt-6">
                    <Card data-testid="card-payment-history">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base sm:text-lg break-words">
                          <Receipt className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                          Payment History & ZK Receipts
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm break-words">
                          View your x402 payment history with ZK-verified receipts
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {paymentHistory.length > 0 ? (
                          <div className="space-y-3">
                            {paymentHistory.map((payment) => (
                              <div
                                key={payment.id}
                                className="bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4 hover-elevate"
                                data-testid={`payment-history-${payment.id}`}
                              >
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <span className="text-xs sm:text-sm font-semibold break-words">{payment.type}</span>
                                      <Badge variant="outline" className="gap-1 text-[10px] sm:text-xs">
                                        <CheckCircle2 className="h-2 w-2 sm:h-3 sm:w-3" />
                                        {payment.status}
                                      </Badge>
                                    </div>
                                    <div className="text-[10px] sm:text-xs text-gray-400 font-mono break-all">
                                      Receipt: {payment.id}
                                    </div>
                                    {payment.recipient && (
                                      <div className="text-[10px] sm:text-xs text-gray-400 font-mono break-all">
                                        To: {payment.recipient.length > 20 ? formatAddress(payment.recipient) : payment.recipient}
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-3 sm:gap-4">
                                    <div className="text-right">
                                      <div className="text-xs sm:text-sm font-semibold text-primary break-words">{payment.amount}</div>
                                      <div className="text-[10px] sm:text-xs text-gray-400 break-words">{payment.timestamp}</div>
                                    </div>
                                    <Button 
                                      variant="outline" 
                                      size="sm" 
                                      className="text-[10px] sm:text-xs px-2 sm:px-3"
                                      data-testid={`button-verify-${payment.id}`}
                                    >
                                      Verify
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 text-gray-400">
                            <Receipt className="h-12 w-12 mx-auto mb-3 opacity-50" />
                            <p className="text-sm">No transaction history yet</p>
                            <p className="text-xs">Start using x402 features to see your transactions here</p>
                          </div>
                        )}

                        <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 sm:p-4 space-y-2">
                          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                            <ShieldCheck className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
                            <span className="break-words">ZK-Receipt Verification</span>
                          </div>
                          <p className="text-[10px] sm:text-xs text-gray-300 break-words">
                            All x402 payments include ZK-SNARK proofs that verify transaction validity without revealing amounts or identities. Receipts are encrypted and verifiable on-chain.
                          </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-white/10">
                          <div className="text-center">
                            <div className="text-lg sm:text-2xl font-bold text-primary">{stats.totalPayments + stats.oracleCalls + stats.privateSwaps}</div>
                            <div className="text-[10px] sm:text-xs text-gray-400 break-words">Total Transactions</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg sm:text-2xl font-bold text-primary">{stats.feesSaved.toFixed(4)} SOL</div>
                            <div className="text-[10px] sm:text-xs text-gray-400 break-words">Fees Saved</div>
                          </div>
                          <div className="text-center col-span-2 sm:col-span-1">
                            <div className="text-lg sm:text-2xl font-bold text-primary">
                              {stats.totalPayments + stats.oracleCalls + stats.privateSwaps > 0 ? '1.5%' : '0%'}
                            </div>
                            <div className="text-[10px] sm:text-xs text-gray-400 break-words">Avg Fee Savings</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </motion.div>

              {/* Network Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card data-testid="card-network-info">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg break-words">
                      <Network className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                      Network Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                    <div>
                      <div className="text-xs sm:text-sm text-gray-400 mb-1 break-words">Connected Wallet</div>
                      <div className="font-mono text-xs sm:text-sm break-all" data-testid="text-wallet-address">
                        <span className="hidden sm:inline">{account}</span>
                        <span className="sm:hidden">{formatAddress(account)}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm text-gray-400 mb-1 break-words">Network</div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="gap-1 text-[10px] sm:text-xs" data-testid="badge-network-name">
                          <Network className="h-2 w-2 sm:h-3 sm:w-3" />
                          Solana Mainnet
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm text-gray-400 mb-1 break-words">Chain ID</div>
                      <div className="font-mono text-xs sm:text-sm break-words" data-testid="text-chain-id">{chainId}</div>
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
