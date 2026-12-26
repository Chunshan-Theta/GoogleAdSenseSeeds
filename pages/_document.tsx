import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const adBreakTest = process.env.NEXT_PUBLIC_ADSENSE_ADBREAK_TEST || 'on';

  return (
    <Html lang="zh-Hant">
      <Head>
        {adsenseId && (
          <>
            <script
              async
              src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
              crossOrigin="anonymous"
              data-adbreak-test={adBreakTest}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.adsbygoogle = window.adsbygoogle || [];
                  window.adBreak = window.adConfig = function(o) { window.adsbygoogle.push(o); };
                  window.adConfig({ preloadAdBreaks: 'on' });
                `,
              }}
            />
          </>
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
