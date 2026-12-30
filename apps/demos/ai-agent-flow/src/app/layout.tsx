import type { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider, ThemeScript, ToastProvider } from '@esgantall/ui';
import { I18nProvider } from '@esgantall/i18n';
import '@esgantall/ui/styles';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin', 'vietnamese'], variable: '--font-primary', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin', 'vietnamese'], variable: '--font-secondary', display: 'swap' });

export const metadata: Metadata = {
  title: 'AI Agent Flow — ESGAntall Demo',
  description: 'Interactive visualizer for multi-step AI agent loops, tool calls, observations, and structured outputs.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head><ThemeScript /></head>
      <body suppressHydrationWarning>
        <ThemeProvider defaultTheme="light">
          <I18nProvider defaultLocale="vi">
            <ToastProvider>{children}</ToastProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
