import { useState, useRef } from 'react'
import './App.css'

function App() {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const [listening, setListening] = useState(false);
    const recognitionRef = useRef(null);

    const startVoice = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert('Voice input is not supported in this browser. Please use Chrome or Edge.');
            return;
        }

        if (listening) {
            recognitionRef.current?.stop();
            setListening(false);
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-IN';        // Indian English accent
        recognition.interimResults = true; // show words as you speak
        recognition.continuous = false;

        recognition.onstart = () => setListening(true);

        recognition.onresult = (e) => {
            const transcript = Array.from(e.results)
                .map(r => r[0].transcript)
                .join('');
            setPrompt(transcript);
        };

        recognition.onend = () => setListening(false);
        recognition.onerror = () => setListening(false);

        recognitionRef.current = recognition;
        recognition.start();
    };

    const getResponse = async () => {
        if (!prompt.trim()) return;
        setLoading(true);
        setResponse('');
        const res = await fetch(`http://localhost:8080/api/get-recipe?prompt=${prompt}`);
        const data = await res.text();
        setResponse(data);
        setLoading(false);
    };

    return (
        <div className="wrap">
            <div className="bg-orb orb1" />
            <div className="bg-orb orb2" />
            <div className="bg-orb orb3" />

            <div className="brand">
                <div className="brand-icon">🔥</div>
                <span className="brand-name">FLAVORA <AI></AI></span>
                <span className="brand-tag">AI Chef</span>
            </div>

            <div className="hero">
                <p className="hero-eyebrow">Powered by AI</p>
                <h1 className="hero-title">Your personal<br /><em>Indian kitchen</em></h1>
                <p className="hero-sub">Tell us what's in your fridge.<br />We'll craft you an authentic Indian recipe.</p>
            </div>

            <div className="card">
                <label className="input-label">Your ingredients</label>
                <div className="input-row">
                    <input
                        type="text"
                        placeholder="paneer, tomato, onion… or use 🎙"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && getResponse()}
                    />
                    <button
                        className={`btn-mic ${listening ? 'listening' : ''}`}
                        onClick={startVoice}
                        title={listening ? 'Stop listening' : 'Speak ingredients'}
                    >
                        {listening ? '■' : '🎙'}
                    </button>
                    <button className="btn" onClick={getResponse} disabled={loading}>
                        ✦ Get recipe
                    </button>
                </div>

                {listening && (
                    <div className="voice-status">
                        <span className="voice-dot" />
                        <span className="voice-dot" />
                        <span className="voice-dot" />
                        <span className="voice-label">Listening… speak your ingredients</span>
                    </div>
                )}

                {loading && (
                    <div className="thinking">
                        <div className="dots">
                            <span className="dot" /><span className="dot" /><span className="dot" />
                        </div>
                        <span className="t-label">Chef is crafting your recipe…</span>
                    </div>
                )}

                {response && !loading && (
                    <>
                        <hr className="divider" />
                        <div className="res-header">
                            <div className="spice-line" />
                            <span className="res-tag">Your recipe</span>
                        </div>
                        <div className="res-box">{response}</div>
                    </>
                )}
            </div>
        </div>
    );
}

export default App
