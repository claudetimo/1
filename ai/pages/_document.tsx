
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="zh-CN">
      <Head>
        <meta charSet="UTF-8" />
        <link rel="manifest" href="./manifest.json" />
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        
        {/* Tailwind CSS CDN (Preserved from original project for compatibility) */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                theme: {
                  extend: {
                    fontFamily: {
                      sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                      gray: {
                        950: '#0b0c0f',
                        900: '#111214',
                        850: '#1e1f22',
                        800: '#232428',
                        750: '#2b2d31',
                        700: '#313338',
                        600: '#383a40',
                      },
                      discord: {
                        blurple: '#5865F2',
                        green: '#23a559',
                        red: '#da373c',
                        yellow: '#f0b232',
                      }
                    }
                  }
                }
              }
            `,
          }}
        />
        <style dangerouslySetInnerHTML={{
          __html: `
            /* Custom scrollbar for Webkit */
            ::-webkit-scrollbar {
              width: 8px;
              height: 8px;
            }
            ::-webkit-scrollbar-track {
              background-color: #2b2d31; 
              border-radius: 4px;
            }
            ::-webkit-scrollbar-thumb {
              background-color: #1a1b1e; 
              border-radius: 4px;
            }
            ::-webkit-scrollbar-thumb:hover {
              background-color: #111214; 
            }
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .no-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `
        }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
