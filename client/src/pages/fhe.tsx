import { Link } from "wouter";
import { Shield, Lock, Code, Zap, CheckCircle, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function FHEEndpoints() {
  const baseUrl = "https://zk-labs.network/fhe";

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4" data-testid="button-back-home">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 break-words">
            FHE API Endpoints
          </h1>
          <p className="text-lg text-gray-400 break-words">
            AES-256-GCM authenticated encryption API mockup. This is NOT true FHE - it's a production-ready encryption service designed to be replaced with actual FHE libraries (TFHE-rs, Microsoft SEAL, Sunscreen FHE).
          </p>
        </div>

        <div className="grid gap-6 mb-8">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Base URL
              </CardTitle>
            </CardHeader>
            <CardContent>
              <code className="text-primary bg-zinc-800 px-4 py-2 rounded block overflow-x-auto" data-testid="text-base-url">
                {baseUrl}
              </code>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                Authentication
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-400 break-words">
                All API requests require an API key in the X-API-Key header.
              </p>
              <div className="bg-zinc-800 p-4 rounded">
                <code className="text-sm" data-testid="text-auth-header">
                  X-API-Key: YOUR_API_KEY
                </code>
              </div>
              <div className="bg-amber-900/20 border border-amber-600/30 p-3 rounded">
                <p className="text-xs text-amber-500 break-words">
                  ⚠️ Demo Mode: For demonstration purposes, any non-empty API key is accepted. Production deployments must implement proper API key validation and rate limiting.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="encrypt" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-zinc-900">
            <TabsTrigger value="encrypt" data-testid="tab-encrypt">Encrypt</TabsTrigger>
            <TabsTrigger value="decrypt" data-testid="tab-decrypt">Decrypt</TabsTrigger>
            <TabsTrigger value="compute" data-testid="tab-compute">Compute</TabsTrigger>
          </TabsList>

          <TabsContent value="encrypt" className="space-y-6 mt-6">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl break-words">POST /encrypt</CardTitle>
                <CardDescription className="break-words">
                  Encrypt data using AES-256-GCM authenticated encryption
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-amber-900/20 border border-amber-600/30 p-3 rounded mb-4">
                  <p className="text-xs text-amber-500 break-words">
                    ⚠️ NOT TRUE FHE: This endpoint uses symmetric AES-256-GCM encryption, not homomorphic encryption. It's a production-ready mockup designed for replacement with actual FHE libraries.
                  </p>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Request Body</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`{
  "data": "Sensitive information",
  "encryptionType": "euint32"
}`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Response</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`{
  "success": true,
  "result": {
    "ciphertext": "a1b2c3d4...",
    "encryptionType": "euint32",
    "iv": "1234567890abcdef...",
    "authTag": "fedcba0987654321...",
    "keyId": "fhe_1730608123_abc123..."
  },
  "note": "Data encrypted using AES-256-GCM..."
}`}
                  </pre>
                  <p className="text-xs text-gray-500 mt-2 break-words">
                    Note: You must save the entire response object (ciphertext, iv, authTag, keyId) to decrypt the data later.
                  </p>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Example Request</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`curl -X POST ${baseUrl}/encrypt \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: your-api-key" \\
  -d '{
    "data": "Secret message",
    "encryptionType": "euint32"
  }'`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Code Example</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`const response = await fetch('${baseUrl}/encrypt', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': 'YOUR_API_KEY'
  },
  body: JSON.stringify({
    data: 'Sensitive information',
    encryptionType: 'euint32'
  })
});

const { result } = await response.json();
// Save the entire result object for decryption
console.log(result.ciphertext);
console.log(result.keyId);`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="decrypt" className="space-y-6 mt-6">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl break-words">POST /decrypt</CardTitle>
                <CardDescription className="break-words">
                  Decrypt AES-256-GCM encrypted data using server-side key derivation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-amber-900/20 border border-amber-600/30 p-3 rounded mb-4">
                  <p className="text-xs text-amber-500 break-words">
                    ⚠️ Requires all metadata from encryption: You must provide ciphertext, iv, authTag, and keyId from the encrypt response.
                  </p>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Request Body</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`{
  "ciphertext": "a1b2c3d4...",
  "iv": "1234567890abcdef...",
  "authTag": "fedcba0987654321...",
  "keyId": "fhe_1730608123_abc123..."
}`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Response</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`{
  "success": true,
  "plaintext": "Sensitive information"
}`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Code Example</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`const response = await fetch('${baseUrl}/decrypt', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': 'YOUR_API_KEY'
  },
  body: JSON.stringify({
    ciphertext: encryptResult.ciphertext,
    iv: encryptResult.iv,
    authTag: encryptResult.authTag,
    keyId: encryptResult.keyId
  })
});

const { plaintext } = await response.json();
console.log(plaintext);`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="compute" className="space-y-6 mt-6">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl break-words">POST /compute</CardTitle>
                <CardDescription className="break-words">
                  Perform operations on encrypted data (DEMO: decrypts server-side, NOT true homomorphic computation)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-900/20 border border-red-600/30 p-3 rounded mb-4">
                  <p className="text-xs text-red-400 break-words">
                    ⚠️ NOT HOMOMORPHIC: This endpoint decrypts data, computes in plaintext, and re-encrypts. True FHE would compute directly on ciphertext without decryption. This is a mockup for demonstration purposes only.
                  </p>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Request Body</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`{
  "operation": "add",
  "operand1": {
    "ciphertext": "...",
    "iv": "...",
    "authTag": "...",
    "keyId": "..."
  },
  "operand2": {
    "ciphertext": "...",
    "iv": "...",
    "authTag": "...",
    "keyId": "..."
  }
}`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Supported Operations</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {["add", "sub", "mul", "div", "eq", "lt", "gt", "lte", "gte", "and", "or", "xor"].map((op) => (
                      <div key={op} className="bg-zinc-800 px-3 py-2 rounded text-sm" data-testid={`operation-${op}`}>
                        {op}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Response</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`{
  "success": true,
  "result": {
    "ciphertext": "...",
    "iv": "...",
    "authTag": "...",
    "keyId": "..."
  },
  "operation": "add",
  "note": "This is a mockup. Real FHE computes on encrypted data without decryption."
}`}
                  </pre>
                  <p className="text-xs text-gray-500 mt-2 break-words">
                    Note: The result is re-encrypted after server-side plaintext computation. This is NOT true homomorphic encryption.
                  </p>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 break-words">Code Example</h3>
                  <pre className="bg-zinc-800 p-4 rounded overflow-x-auto text-sm">
{`// IMPORTANT: This decrypts on server, computes in plaintext,
// then re-encrypts. NOT true homomorphic computation!

const response = await fetch('${baseUrl}/compute', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': 'YOUR_API_KEY'
  },
  body: JSON.stringify({
    operation: 'add',
    operand1: encryptedValue1, // Full encryption metadata
    operand2: encryptedValue2  // Full encryption metadata
  })
});

const { result } = await response.json();
// Result is re-encrypted, requires decryption to read
console.log(result.ciphertext);`}
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="grid gap-6 mt-8">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                Encryption Types
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {[
                  { type: "euint8", desc: "8-bit encrypted unsigned integer (0-255)" },
                  { type: "euint16", desc: "16-bit encrypted unsigned integer (0-65,535)" },
                  { type: "euint32", desc: "32-bit encrypted unsigned integer (0-4,294,967,295)" },
                  { type: "euint64", desc: "64-bit encrypted unsigned integer" },
                  { type: "ebool", desc: "Encrypted boolean (true/false)" },
                ].map((item) => (
                  <div key={item.type} className="flex flex-col sm:flex-row sm:items-center gap-2 bg-zinc-800 p-3 rounded">
                    <code className="text-primary font-semibold" data-testid={`type-${item.type}`}>
                      {item.type}
                    </code>
                    <span className="text-sm text-gray-400 break-words">{item.desc}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Rate Limits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold break-words">Free Tier: 1,000 requests/day</p>
                    <p className="text-sm text-gray-400 break-words">Perfect for development and testing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold break-words">Pro Tier: 100,000 requests/day</p>
                    <p className="text-sm text-gray-400 break-words">For production applications</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold break-words">Enterprise: Unlimited</p>
                    <p className="text-sm text-gray-400 break-words">Custom solutions with dedicated support</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle>Error Codes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { code: "400", desc: "Bad Request - Invalid parameters" },
                  { code: "401", desc: "Unauthorized - Invalid or missing API key" },
                  { code: "429", desc: "Too Many Requests - Rate limit exceeded" },
                  { code: "500", desc: "Internal Server Error - Please contact support" },
                ].map((error) => (
                  <div key={error.code} className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
                    <code className="text-red-400 font-semibold" data-testid={`error-${error.code}`}>
                      {error.code}
                    </code>
                    <span className="text-gray-400 break-words">{error.desc}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 p-6 bg-zinc-900 border border-zinc-800 rounded-lg">
          <h2 className="text-xl sm:text-2xl font-bold mb-4 break-words">Get Started</h2>
          <p className="text-gray-400 mb-4 break-words">
            Ready to integrate FHE into your application? Start building with our SDK and examples.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/dapp">
              <Button className="w-full sm:w-auto" data-testid="button-try-dapp">
                Try DApp
              </Button>
            </Link>
            <a
              href="https://github.com/ZKEncrypt-AI/zkencrypt-sdk"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="outline" className="w-full" data-testid="button-view-sdk">
                View SDK
              </Button>
            </a>
            <a
              href="https://github.com/ZKEncrypt-AI/zkencrypt-examples"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="outline" className="w-full" data-testid="button-view-examples">
                View Examples
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
