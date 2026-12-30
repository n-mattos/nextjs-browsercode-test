import Link from 'next/link'
import { Suspense } from 'react'
import { headers } from 'next/headers'
async function Slow() {
  await new Promise((r) => setTimeout(r, 500))
  const h = await headers()
  return <p>STREAMED host={h.get('host')}</p>
}
export default function Page() {
  return <main><h1>Hello Next PROBE</h1><Link href="/about">About</Link><Suspense fallback={<p>Loading</p>}><Slow /></Suspense></main>
}
