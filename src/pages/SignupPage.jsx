import React from 'react';
import { observer } from 'mobx-react-lite';
import { Button, FormGroup, InputGroup, Card, Elevation } from '@blueprintjs/core';
import { useProject } from '../project';
import FormaLogo from '../forma-logo.png';

export const SignupPage = observer(() => {
    const project = useProject();
    const [email, setEmail] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const [message, setMessage] = React.useState('');
    const [error, setError] = React.useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const result = await project.signIn(email);
            setMessage(result.message);
            setEmail('');
        } catch (err) {
            setError(err.message || 'Failed to send login link');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            style={{
                width: '100vw',
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, var(--background-dark) 0%, var(--background-panel) 100%)',
            }}
        >
            <Card
                elevation={Elevation.FOUR}
                style={{
                    width: '400px',
                    padding: '40px',
                    background: 'var(--background-panel)',
                    border: '1px solid var(--border-color)',
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <img src={FormaLogo} alt="Forma Logo" style={{ height: '60px', marginBottom: '20px' }} />
                    <h1 style={{ margin: '0 0 10px 0', color: 'var(--text-primary)', fontSize: '28px', fontWeight: 600 }}>
                        Welcome to Forma
                    </h1>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '14px' }}>
                        Sign in to start creating amazing designs
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <FormGroup
                        label="Email Address"
                        labelFor="email-input"
                        style={{ marginBottom: '20px' }}
                    >
                        <InputGroup
                            id="email-input"
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={loading}
                            large
                            autoFocus
                            style={{
                                background: 'var(--background-element)',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-primary)',
                            }}
                        />
                    </FormGroup>

                    {message && (
                        <div
                            style={{
                                padding: '12px',
                                marginBottom: '20px',
                                background: 'rgba(99, 102, 241, 0.1)',
                                border: '1px solid var(--primary-color)',
                                borderRadius: '6px',
                                color: 'var(--primary-color)',
                                fontSize: '14px',
                            }}
                        >
                            {message}
                        </div>
                    )}

                    {error && (
                        <div
                            style={{
                                padding: '12px',
                                marginBottom: '20px',
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid #ef4444',
                                borderRadius: '6px',
                                color: '#ef4444',
                                fontSize: '14px',
                            }}
                        >
                            {error}
                        </div>
                    )}

                    <Button
                        type="submit"
                        intent="primary"
                        loading={loading}
                        disabled={!email || loading}
                        large
                        fill
                        style={{
                            background: 'var(--primary-color)',
                            fontWeight: 500,
                        }}
                    >
                        Send Magic Link
                    </Button>
                </form>

                <div style={{ marginTop: '30px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '12px' }}>
                    We'll send you a magic link to sign in without a password
                </div>
            </Card>
        </div>
    );
});
