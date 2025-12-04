import type { Metadata } from 'next'
import './globals.css'
// Import the CursorPrompt component
import CursorPrompt from './components/CursorPrompt'

export const metadata: Metadata = {
  title: 'GYM FREAK',
  description: 'Transform your body with expert trainers and world-class equipment.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {/* 
          CursorPrompt Component Usage:
          
          Basic usage (default links):
          <CursorPrompt />
          
          Disable the component:
          <CursorPrompt enabled={false} />
          
          Custom navigation links:
          <CursorPrompt 
            links={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: 'Pricing', href: '/pricing' },
              { label: 'Contact', href: '/contact' }
            ]}
          />
        */}
        <CursorPrompt />
        {children}
      </body>
    </html>
  )
}

