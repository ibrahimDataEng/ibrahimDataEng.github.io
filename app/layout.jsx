import './globals.css';

export const metadata = {
  title: 'Ibrahim Shahen — Software Engineer',
  description:
    'Ibrahim Shahen, Software Engineer. Builder of PROTON, a headless e-commerce stack for Arabic markets.',
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
