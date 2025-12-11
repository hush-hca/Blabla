# Blabla - Voice of the People

A decentralized voice-sharing Farcaster Mini App where users share emotions and react through anonymous or authenticated voices.

## Features

- 🎤 **Voice Messages**: Record and share up to 10-second voice messages
- 🎭 **Anonymous/Public Mode**: Choose to post anonymously or with your identity
- 💬 **Emoji Reactions**: React to messages with Telegram-style emojis
- 💰 **Token Economy**: Burn $Bla tokens to send messages, earn rewards for popular content
- 🔥 **Scream Mode**: Bear Market special - 50% off message costs
- 📱 **Telegram-style UI**: Familiar interface for easy adoption

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Blockchain**: Base Network
- **Wallet**: RainbowKit + Wagmi with Farcaster Mini App connector
- **Database**: Supabase (PostgreSQL) with Prisma ORM
- **Smart Contracts**: Foundry (Solidity)
- **Deployment**: Vercel

## Setup

### Prerequisites

- Node.js 22.11.0 or higher
- Foundry (for smart contracts)
- Supabase account
- Neynar API key

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

Fill in your environment variables:
- `NEYNAR_API_KEY`: Your Neynar API key
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service role key
- `DATABASE_URL`: Your Supabase database connection string
- `BLA_TOKEN_CONTRACT_ADDRESS`: Deployed contract address

3. Set up Prisma:
```bash
npx prisma generate
npx prisma migrate dev
```

4. Set up Supabase Storage:
   - Create a bucket named `voice-messages`
   - Set it to public

5. Set up Foundry contracts:
```bash
cd contracts
forge install OpenZeppelin/openzeppelin-contracts
forge build
```

## Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── messages/      # Message CRUD
│   │   ├── reactions/     # Reaction handling
│   │   └── cron/          # Cron jobs
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # React providers (Wagmi, RainbowKit)
├── components/            # React components
│   ├── VoiceRecorder.tsx  # Voice recording UI
│   ├── VoiceMessageBubble.tsx # Message display
│   └── EmojiReactions.tsx # Reaction UI
├── contracts/             # Foundry smart contracts
│   └── src/
│       └── BlaToken.sol   # ERC-20 token contract
├── lib/                   # Utility libraries
│   ├── wagmi.ts          # Wagmi configuration
│   ├── supabase.ts       # Supabase client
│   └── prisma.ts         # Prisma client
└── prisma/
    └── schema.prisma     # Database schema
```

## ReviewMe Guidelines Compliance

✅ **Guideline (1)**: `sdk.actions.ready()` called first in `app/providers.tsx`
✅ **Guideline (2)**: `farcasterMiniApp()` connector has highest priority in `lib/wagmi.ts`
✅ **Guideline (3)**: RPC Fallback Strategy with 10+ Base RPC endpoints, 2s timeout, 0 retries
✅ **Guideline (6)**: Cron job scheduled via `vercel.json`
✅ **Guideline (7)**: Database schema defined with Prisma ORM

## Token Economy

- **Message Transmission**: Burn $X $Bla tokens (configurable)
- **Scream Mode**: 50% discount during Bear Market
- **Popular Messages**: Reward $Bla from pool for messages with Y+ positive emojis
- **Reactions**: Small $Bla reward for engagement

## License

ISC

