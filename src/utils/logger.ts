export function logNotification(type: string, details: Record<string, any>) {
  try {
    const timestamp = new Date().toISOString();
    // Simple structured log for analytics/debugging
    console.info('[NOTIFICATION]', { timestamp, type, details });
  } catch (e) {
    // Fallback to avoid breaking UI due to logging
    console.info('[NOTIFICATION]', type, details);
  }
}

