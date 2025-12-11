# Blabla Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   - Copy `.env.example` to `.env`
   - Fill in all required values (see below)

3. **Set Up Database**
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

4. **Set Up Supabase Storage**
   - Go to your Supabase dashboard
   - Create a bucket named `voice-messages`
   - Set it to public

5. **Set Up Smart Contracts (Optional for now)**
   ```bash
   cd contracts
   forge install OpenZeppelin/openzeppelin-contracts
   forge build
   ```

6. **Run Development Server**
   ```bash
   npm run dev
   ```

## Environment Variables Required

### Farcaster / Neynar
- `NEYNAR_API_KEY`: Get from https://neynar.com

### Supabase
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service role key (keep secret!)
- `DATABASE_URL`: PostgreSQL connection string from Supabase

### Token Configuration
- `MESSAGE_TRANSMISSION_COST`: Cost in wei (default: 1000000000000000000 = 1 token)
- `POPULAR_MESSAGE_THRESHOLD`: Number of positive emojis needed (default: 10)
- `REACTION_REWARD`: Reward for reacting in wei (default: 100000000000000000 = 0.1 token)

### Smart Contract (After deployment)
- `BLA_TOKEN_CONTRACT_ADDRESS`: Deployed contract address

### Vercel Cron (Optional)
- `CRON_SECRET`: Secret for protecting cron endpoint

## Important Notes

1. **Farcaster Mini App SDK**: The app calls `sdk.actions.ready()` first on load (ReviewMe Guideline 1)

2. **Wallet Connection**: `farcasterMiniApp()` connector has highest priority (ReviewMe Guideline 2)

3. **RPC Fallback**: Configured with 12+ Base RPC endpoints, 2s timeout, 0 retries (ReviewMe Guideline 3)

4. **Cron Jobs**: Scheduled via `vercel.json` to run every 6 hours (ReviewMe Guideline 6)

5. **Database**: Uses Prisma ORM with Supabase PostgreSQL (ReviewMe Guideline 7)

## Next Steps

1. Deploy smart contract to Base network
2. Update `BLA_TOKEN_CONTRACT_ADDRESS` in `.env`
3. Implement actual token burn logic in `lib/token-burn.ts`
4. Implement actual reward distribution in cron job
5. Deploy to Vercel

## Testing Locally

The app will work locally but:
- Farcaster Mini App features require running in Farcaster client
- Wallet connection will fall back to other connectors
- Smart contract interactions need deployed contract

