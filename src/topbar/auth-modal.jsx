import React from 'react';
import { observer } from 'mobx-react-lite';
import { Dialog, Button, FormGroup, InputGroup, Classes } from '@blueprintjs/core';

export const AuthModal = observer(({ isOpen, onClose, onSubmit }) => {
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
            const result = await onSubmit(email);
            setMessage(result.message);
            setEmail('');
            // Close modal after 2 seconds
            setTimeout(() => {
                onClose();
                setMessage('');
            }, 2000);
        } catch (err) {
            setError(err.message || 'Failed to send login link');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title="Sign In"
            style={{ width: '400px' }}
        >
            <div className={Classes.DIALOG_BODY}>
                <form onSubmit={handleSubmit}>
                    <FormGroup
                        label="Email"
                        labelFor="email-input"
                        helperText="We'll send you a magic link to sign in"
                    >
                        <InputGroup
                            id="email-input"
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={loading}
                            autoFocus
                        />
                    </FormGroup>

                    {message && (
                        <div style={{ color: 'green', marginTop: '10px', fontSize: '14px' }}>
                            {message}
                        </div>
                    )}

                    {error && (
                        <div style={{ color: 'red', marginTop: '10px', fontSize: '14px' }}>
                            {error}
                        </div>
                    )}
                </form>
            </div>
            <div className={Classes.DIALOG_FOOTER}>
                <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                    <Button onClick={onClose} disabled={loading}>
                        Cancel
                    </Button>
                    <Button
                        intent="primary"
                        onClick={handleSubmit}
                        loading={loading}
                        disabled={!email || loading}
                    >
                        Send Magic Link
                    </Button>
                </div>
            </div>
        </Dialog>
    );
});
