const API_DELAY = 900;

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export async function simulateCartRequest() {
  await wait(API_DELAY);
  return { ok: true };
}
