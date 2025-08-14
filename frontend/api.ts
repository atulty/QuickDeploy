const API = import.meta.env.VITE_API_BASE ?? '';

export async function ping() {
    const res = await fetch(`${API}/api/health`);
    return res.json();
}

export async function deploy(serviceName: string, version: string) {
    const res = await fetch(`${API}/api/deploy`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ serviceName, version })
    });
    return res.json();
}

export async function status() {
    const res = await fetch(`${API}/api/status`);
    return res.json();
}