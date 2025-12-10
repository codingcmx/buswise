# RingGenie AI

RingGenie AI is an AI phone receptionist for US local service businesses. It answers calls, answers questions, and books appointments.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and provide your credentials:

- `DATABASE_URL`: Your database connection string (PostgreSQL or SQLite). Defaults to SQLite `file:./dev.db` in schema.
- `JWT_SECRET`: A secure random string for session tokens.
- `TWILIO_ACCOUNT_SID`: Your Twilio Account SID.
- `TWILIO_AUTH_TOKEN`: Your Twilio Auth Token.
- `TWILIO_PHONE_NUMBER`: Your Twilio Phone Number (e.g., +1555...).
- `LLM_API_KEY`: API Key for your LLM provider (not currently used in mock implementation but ready).

### 3. Database Setup

Initialize the database (Prisma + SQLite/Postgres):

```bash
npx prisma migrate dev --name init
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Authentication**: Email/Password signup and login.
- **Business Management**: Manage multiple businesses, configure scripts, and aggressiveness.
- **FAQ Management**: Add custom FAQs for the AI to answer.
- **AI Receptionist**: Handles inbound calls via Twilio, answers questions, and books appointments.
- **Call Logs**: View transcripts of all calls.
- **Appointments**: View booked appointments.

## Twilio Integration

To test the voice capabilities:

1. Expose your local server using ngrok: `ngrok http 3000`.
2. Configure your Twilio Phone Number's Voice Webhook to point to `https://your-ngrok-url/api/twilio/voice`.
3. Call your Twilio number.

## LLM Configuration

The current implementation uses a mock LLM handler in `src/lib/llm/client.ts` for demonstration purposes. To use a real LLM (OpenAI, Gemini, etc.):

1. Edit `src/lib/llm/client.ts`.
2. Implement the API call to your provider using `LLM_API_KEY`.
3. Ensure the response format matches the `processCallWithLLM` return signature.
