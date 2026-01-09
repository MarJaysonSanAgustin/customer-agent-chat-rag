AI-powered chatbot

## Technologies

- ollama
- vector embedding, qdrant database
- react
- nextjs
- typescript

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Features

- Scrape data
- Trigger vector embeddings to the vector database (ollama, nomic-embed-text and qdrant vector database)
- Chat feature (Workflow: Enter chat, retrieve relevant contents, generate response)

## Screenshots

Chat UI
![Chat](images/awesomebank-ai-chat.png)

Data Page
![Data Page](images/awesomebank-data.png)

Demo
![Data Page](./images/demo.gif)

## API Routes

- `POST` `/api/embeddings` - trigger vector embedding to the vector database
- `GET` `/api/embeddings` - get relevant information about a query
- `POST` `/api/scrap` - trigger a headless browser for scraping a web content

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.
