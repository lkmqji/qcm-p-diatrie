export const config = {
  runtime: 'edge',
};

const PING_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store, no-cache, must-revalidate',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default async function handler(req) {
  if (req && req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: PING_HEADERS,
    });
  }

  return new Response(JSON.stringify({ status: 'ok', time: Date.now() }), {
    status: 200,
    headers: PING_HEADERS,
  });
}
