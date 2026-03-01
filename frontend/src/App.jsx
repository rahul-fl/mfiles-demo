import { useState, useEffect } from 'react';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [vaults, setVaults] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);

  const login = async () => {
    try {
      const res = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      if (res.ok) {
        setLoggedIn(true);
      } else {
        console.error('login failed', res.status);
      }
    } catch (e) {
      console.error('login error', e);
    }
  };

  useEffect(() => {
    if (loggedIn) {
      (async () => {
        try {
          const r = await fetch('http://localhost:3000/api/get-vaults', { method: 'POST' });
          const data = await r.json();
          setVaults(data);
        } catch (e) {
          console.error('vault fetch error', e);
        }
      })();
    }
  }, [loggedIn]);

  return (
    <div style={{ padding: 20 }}>
      {!loggedIn && (
        <div>
          <div>
            <input
              type="text"
              placeholder="username"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button onClick={login}>Login</button>
        </div>
      )}
      {vaults && (
        <div>
          <h2>Vaults</h2>
          <pre>{JSON.stringify(vaults, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
