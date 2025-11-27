export const dynamic = 'force-dynamic'

export default async function Page() {
  const time = new Date().toISOString();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <main>
        <p>Now is: {time}</p>
      </main>
    </div>
  );
}
