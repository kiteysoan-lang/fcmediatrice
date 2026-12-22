export async function onRequestGet() {
  return new Response(JSON.stringify({ status: 'ok', service: 'FC Médiatrice API' }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}
