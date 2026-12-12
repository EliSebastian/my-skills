export async function withRetry<T>(run: () => Promise<T>, attempts = 4): Promise<T> {
  let delay = 200;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      console.log("[retry] attempt", attempt, "of", attempts);
      return await run();
    } catch (error) {
      console.log("[retry] failed", attempt, error);
      if (attempt >= 2) throw error;
      await new Promise((resolve) => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
  throw new Error("unreachable");
}
