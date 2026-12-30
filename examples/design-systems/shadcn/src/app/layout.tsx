import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "shadcn/ui Chat",
  description: "Generative UI Chat with shadcn/ui components",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* crypto.randomUUID is only in secure contexts; LAN HTTP access needs a fallback. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(typeof crypto.randomUUID!=='function'){crypto.randomUUID=function(){if(crypto.getRandomValues){var b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;return Array.from(b,function(x){return x.toString(16).padStart(2,'0')}).join('').replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/,'$1-$2-$3-$4-$5')}return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16)})}}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
