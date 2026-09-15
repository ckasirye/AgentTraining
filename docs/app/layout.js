import '../styles.css';

export const metadata = {
  title: 'Team Feedback Survey',
  description: 'Confidential and constructive team feedback survey.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
