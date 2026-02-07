import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const HelloWorld: React.FC = () => {
    const [status, setStatus] = useState<'loading' | 'connected' | 'error'>('loading');
    const [errorMessage, setErrorMessage] = useState<string>('');

    useEffect(() => {
        const checkConnection = async () => {
            try {
                const { error } = await supabase.from('_connection_test_').select('*').limit(1);

                // If we get an error, we check if it's because the table doesn't exist.
                // If the table doesn't exist, it means we successfully reached the Supabase API!
                const isTableNotFoundError =
                    error?.code === '42P01' ||
                    error?.code === 'PGRST116' ||
                    error?.message?.includes('schema cache') ||
                    error?.message?.includes('does not exist');

                if (error && !isTableNotFoundError) {
                    console.error('Supabase connection error:', error);
                    setErrorMessage(error.message || JSON.stringify(error));
                    setStatus('error');
                } else {
                    setStatus('connected');
                }
            } catch (err: any) {
                console.error('Failed to connect to Supabase:', err);
                setErrorMessage(err.message || 'Unknown error');
                setStatus('error');
            }
        };

        checkConnection();
    }, []);

    return (
        <div className="hello-container">
            <div className="glass-card">
                <h1 className="gradient-text">Привет, мир!</h1>
                <p className="subtitle">Добро пожаловать в ваше приложение на React + Supabase</p>

                <div className={`status-badge ${status}`}>
                    {status === 'loading' && 'Проверка подключения...'}
                    {status === 'connected' && 'Supabase подключен ✅'}
                    {status === 'error' && (
                        <div className="error-details">
                            <span>Ошибка подключения ❌</span>
                            <p className="error-message">{errorMessage}</p>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
        .hello-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
          width: 100%;
          padding: 2rem;
        }

        .error-details {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .error-message {
          font-size: 0.8rem;
          opacity: 0.8;
          margin: 0;
          max-width: 300px;
          word-break: break-word;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          padding: 3rem;
          text-align: center;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          max-width: 500px;
          animation: fadeIn 0.8s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .gradient-text {
          background: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 3.5rem;
          margin-bottom: 1rem;
          font-weight: 800;
        }

        .subtitle {
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.1rem;
          margin-bottom: 2rem;
        }

        .status-badge {
          display: inline-block;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .status-badge.loading {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        .status-badge.connected {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .status-badge.error {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        @media (prefers-color-scheme: light) {
          .glass-card {
            background: rgba(0, 0, 0, 0.02);
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
          }
          .subtitle {
            color: rgba(0, 0, 0, 0.5);
          }
        }
      `}</style>
        </div>
    );
};

export default HelloWorld;
