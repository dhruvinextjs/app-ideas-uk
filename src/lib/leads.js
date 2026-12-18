/**
 * Sends the "Get a Free Demo" form to the backend.
 *
 * TODAY (static mode): waits a moment, logs the data in the browser console
 * and returns success, so the whole form flow can be tested without a backend.
 *
 * LATER: when the Node.js developer gives the API, replace the body with:
 *
 *   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/leads`, {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   });
 *   const json = await res.json().catch(() => ({}));
 *   if (!res.ok) throw new Error(json.message || 'Something went wrong. Please try again.');
 *   return json;
 */
export async function submitLead(payload) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  console.log('[lead - static mode]', payload);
  return { ok: true };
}