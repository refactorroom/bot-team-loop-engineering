"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="shell"><section className="empty-state" role="alert"><p>Couldn’t load tasks.</p><span>Check the database path and permissions, then retry.</span><p><button className="secondary-button" onClick={() => reset()}>Retry</button></p></section></main>;
}
