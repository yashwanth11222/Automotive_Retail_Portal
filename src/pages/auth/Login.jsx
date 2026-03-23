import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Zap, Mail, Lock, LogIn, ShieldCheck, User, AlertCircle } from 'lucide-react';

export default function Login() {
  const { login, theme } = useData();
  const navigate = useNavigate();
  const [role, setRole] = useState('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const success = login({ email, password });
      if (success) {
        navigate('/');
      } else {
        setError('Invalid credentials for this role.');
        setLoading(false);
      }
    }, 800);
  };

  const setDemo = (targetRole) => {
    setRole(targetRole);
    if (targetRole === 'admin') {
      setEmail('admin@nexgile.com');
      setPassword('admin123');
    } else {
      setEmail('client@joyride.com');
      setPassword('client123');
    }
  };

  return (
    <div className={`login-page ${theme === 'light' ? 'light-theme' : ''}`}>
      <div className="login-container animate-in">
        <div className="login-logo-box">
          <Zap size={40} fill="var(--accent-primary)" color="var(--accent-primary)" />
          <h1>Nexgile Portal</h1>
        </div>

        <div className="login-card">
          <h2>Welcome Back</h2>
          <p>Sign in to your {role} account</p>

          <div className="role-switcher">
            <button className={role === 'admin' ? 'active' : ''} onClick={() => setDemo('admin')}>Admin</button>
            <button className={role === 'customer' ? 'active' : ''} onClick={() => setDemo('customer')}>Client</button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <Mail size={16} className="input-icon" />
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="input-group">
              <Lock size={16} className="input-icon" />
              <input 
                type="password" 
                placeholder="Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>

            {error && <div className="login-error"><AlertCircle size={14} /> {error}</div>}

            <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
              {loading ? 'Authenticating...' : <><LogIn size={18} /> Sign In</>}
            </button>
          </form>
          
          <div className="demo-tip">Click Admin or Client above to auto-fill demo credentials</div>
        </div>

        <div className="login-footer">
          &copy; 2026 Nexgile Automotive · Secure Portal
        </div>
      </div>

      <style>{`
        .login-page {
          height: 100vh; width: 100vw; display: flex; align-items: center; justify-content: center;
          background: var(--bg-primary);
        }
        .login-container { width: 100%; max-width: 400px; }
        .login-logo-box { margin-bottom: 24px; text-align: center; }
        .login-card {
          background: var(--bg-card); padding: 32px; border-radius: var(--radius-lg);
          border: 1px solid var(--border); box-shadow: var(--shadow-md);
        }
        .login-card h2 { font-size: 1.5rem; text-align: center; margin-bottom: 4px; }
        .login-card p { color: var(--text-secondary); font-size: 0.85rem; text-align: center; margin-bottom: 24px; text-transform: capitalize; }

        .role-switcher {
          display: flex; background: var(--bg-secondary); border-radius: 8px; padding: 4px; margin-bottom: 24px;
        }
        .role-switcher button {
          flex: 1; border: none; background: none; color: var(--text-secondary); padding: 8px;
          font-size: 0.85rem; font-weight: 600; cursor: pointer; border-radius: 6px; transition: all 0.2s;
        }
        .role-switcher button.active { background: var(--bg-card); color: var(--accent-primary); box-shadow: var(--shadow-sm); }

        .input-group { position: relative; margin-bottom: 16px; }
        .input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
        .input-group input { width: 100%; padding-left: 44px; }

        .login-error { 
          display: flex; align-items: center; gap: 8px; color: var(--accent-error); 
          font-size: 0.75rem; margin-bottom: 16px; background: rgba(239, 68, 68, 0.05); padding: 8px; border-radius: 6px;
        }

        .login-btn { width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px; margin-top: 8px; }
        .demo-tip { font-size: 0.7rem; color: var(--text-muted); text-align: center; margin-top: 16px; }
        .login-footer { margin-top: 24px; text-align: center; font-size: 0.75rem; color: var(--text-muted); }
      `}</style>
    </div>
  );
}


