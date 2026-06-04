export async function register() {
    if (process.env.NEXT_RUNTIME !== "nodejs") return;

    const { runMigrations } = await import("./lib/db/migrate");
    const { logger } = await import("./lib/logger");
    try {
        await runMigrations();
    } catch (error) {
        logger.error({ err: error }, "Migration runner failed");
        throw error;
    }
}
