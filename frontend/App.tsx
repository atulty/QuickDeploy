import React, { useEffect, useState } from 'react'
import { ping, deploy, status } from './api'

export default function App() {
    const [health, setHealth] = useState<any>({})
    const [serviceName, setServiceName] = useState('orders')
    const [version, setVersion] = useState('v1.0.0')
    const [deployments, setDeployments] = useState<any>({})
    const [count, setCount] = useState(0)
    const [busy, setBusy] = useState(false)
    const [message, setMessage] = useState('')

    useEffect(() => { ping().then(setHealth) }, [])

    const doDeploy = async () => {
        setBusy(true)
        setMessage('')
        try {
            const res = await deploy(serviceName, version)
            setMessage(`Deployed ${res.service}:${res.version} @ ${res.timestamp}`)
            await refresh()
        } finally { setBusy(false) }
    }

    const refresh = async () => {
        const s = await status()
        setDeployments(s.deployments)
        setCount(s.count)
    }

    return (
        <div className="container">
            <h1>QuickDeploy</h1>
            <div className="card">
                <div>Backend health: <b>{health.status ?? '...'}</b></div>
                <div style={{marginTop:12}} className="grid">
                    <input placeholder="service" value={serviceName} onChange={e=>setServiceName(e.target.value)} />
                    <input placeholder="version" value={version} onChange={e=>setVersion(e.target.value)} />
                    <button disabled={busy} onClick={doDeploy}>{busy? 'Deploying...' : 'Deploy'}</button>
                </div>
                {message && <p style={{marginTop:12}}>{message}</p>}
                <button style={{marginTop:12}} onClick={refresh}>Refresh status</button>
                <h3 style={{marginTop:16}}>Current Deployments ({count})</h3>
                <pre>{JSON.stringify(deployments, null, 2)}</pre>
            </div>
        </div>
    )
}