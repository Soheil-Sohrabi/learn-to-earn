import { Plus_Jakarta_Sans } from 'next/font/google';
import Nav from './Nav';
import './globals.css';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '700', '800'] });

export const metadata = {
  title: { default: 'Learn to Earn — online courses in code, AI and freelancing', template: '%s · Learn to Earn' },
  description: 'Project-based online courses in JavaScript, AI, blockchain, data and freelancing. Learn at your pace and track your progress.',
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
};
export const viewport = { themeColor: '#0b5cff' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body className={font.className}>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap foot-in">
            <div>
              <p className="logo light"><span>L2E</span>Learn to Earn</p>
              <p>Online courses taught by working practitioners. Run from Coventry · hello@learntoearn.example</p>
            </div>
            <p className="credit">Design based on “Online Education &amp; LMS Website UI UX – 22 Pages” by XpartUI Agency, <a href="https://www.figma.com/community/file/1611384125331734933" target="_blank" rel="noopener">Figma Community</a>, CC BY 4.0. Built by <a href="https://soheilsohrabi.com" target="_blank" rel="noopener">Soheil Sohrabi</a>.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
