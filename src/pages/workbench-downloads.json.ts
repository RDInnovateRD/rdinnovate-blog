import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { workbenchEditions } from '../lib/editions';

// Read by Dr Spark on https://rdinnovate.com/ (GitHub Pages serves it with Access-Control-Allow-Origin: *).
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ editions: workbenchEditions(`${site.url}/workbench/`) }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
