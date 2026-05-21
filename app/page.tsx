import { redirect } from 'next/navigation'

// Root redirects to inbox. Proxy handles auth — unauthenticated
// users are redirected to /login before reaching this page.
export default function RootPage() {
  redirect('/inbox')
}
