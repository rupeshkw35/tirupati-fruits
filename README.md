This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Get a Quote

The form sends quote requests through Gmail SMTP. If you don't have a `.env.local` file yet, copy [`.env.example`](.env.example) to `.env.local` in the project root. Fill in these values only in `.env.local`.

- Set `SMTP_USER` to the Gmail address that will send and receive quote requests. When a customer provides an email address, replying to the message reaches them directly.
- Set `SMTP_APP_PASSWORD` to a [Google app password](https://myaccount.google.com/apppasswords) generated for that account with 2-Step Verification enabled. Keep your regular Google password private.

Restart the development server after editing `.env.local`. Git ignores this file. For production, set both variables in your hosting provider's server environment and redeploy. Keep the names as shown so the credentials stay on the server.

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
