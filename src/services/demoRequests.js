// Public Book Demo submission call to exambro-api through the /api proxy.

const ENDPOINT = '/api/v1/demo-requests';

export class DemoRequestError extends Error {
    constructor(message, fieldErrors = {}) {
        super(message);
        this.fieldErrors = fieldErrors;
    }
}

export async function submitDemoRequest(payload) {
    let res;
    try {
        res = await fetch(ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(15000)
        });
    } catch {
        throw new DemoRequestError('We could not reach the server. Check your connection and try again.');
    }

    let body = null;
    try {
        body = await res.json();
    } catch {
        // non-JSON error page from a proxy
    }

    if (res.ok && body?.success) return body.data;
    if (res.status === 429) {
        throw new DemoRequestError(body?.message || 'Too many attempts. Please wait a few minutes and try again.');
    }
    throw new DemoRequestError(
        res.status === 400 && body?.message ? body.message : 'Something went wrong on our side. Please try again in a moment.',
        body?.fieldErrors || {}
    );
}
