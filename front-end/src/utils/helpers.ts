/**
 * Benzersiz ID oluşturur
 */
export function createDesignId(prefix: string): string {
	return `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Mock API gecikmesi simüle eder
 */
export function mockDelay(ms: number = 500): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
