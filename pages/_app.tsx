import type { AppProps } from "next/app";
import "./globals.css";
import Head from "next/head";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${geistSans.variable} ${geistMono.variable}`}>
      <Head>
        <title>Costy - Votre rentabilité sous contrôle</title>
        <meta
          name="description"
          content="Automatisez le food cost, analysez vos marges et suivez l'évolution des prix pour optimiser la rentabilité de votre restaurant"
        />
      </Head>
      <Component {...pageProps} />
    </div>
  );
}
