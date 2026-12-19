// Same GET endpoint and response shape as the original HTML application.
export async function querySupport(question) {
  const params = new URLSearchParams({ question });
  const response = await fetch(`/api/v1/query?${params}`, {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Support service returned HTTP ${response.status}`);
  }
  const data = await response.json();
  return typeof data?.answer === 'string' && data.answer.trim()
    ? data.answer
    : 'No answer received.';
}
