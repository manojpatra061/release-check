## Backend endpoints

- **GraphQL**: https://release-check-lk80.onrender.com/graphql
- **LLM (let AI analyze your release and tell you what to focus next)**: https://release-check-lk80.onrender.com/analyze-release/`release-id`

## Frontend UI

- **Next.js**: https://release-check-eight.vercel.app

## Run locally

1. **Prerequisites**
   - Postgres connection string
   - Google's gemini API key

2. **Clone repo**
   - `mkdir release-check`
   - `cd release-check`
   - `git clone https://github.com/manojpatra061/release-check.git .`
   - `pnpm install`
3. **Step-1: start backend server**
   - Set environment variables (PORT, DATABASE_URL, GOOGLE_GENERATIVE_AI_API_KEY) as in [.env.example](./apps/api/.env.example) file.
   - `pnpm --filter api run db:deploy`
   - `pnpm --filter api run build`
   - `pnpm --filter api run start` (it should should display graphql api url like http://localhost:4000/graphql in you terminal.
   - > **NOTE**: If you want to start development server, you can skip build and start process and simply run `pnpm --filter api run dev`.
     > `)
4. **Step-2: start frontend server**
   - Set environment variables (NEXT_PUBLIC_GRAPHQL_URL=`http://localhost:4000/graphql`) as in [.env.example](./apps/web/.env.example) file.
   - `pnpm --filter web run build`
   - `pnpm --filter web run start` (it should should display graphql api url like http://localhost:3000/ in you terminal.)
   - > **NOTE**: If you want to start development server, you can skip build and start process and simply run `pnpm --filter web run dev`.

## Run locally using Docker
