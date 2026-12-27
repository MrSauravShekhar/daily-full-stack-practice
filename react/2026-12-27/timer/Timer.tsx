// Reconstructed from practice notes.
import { useEffect, useState } from "react";

export default function Timer() {
    const [timer, setTimer] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) return;
        const intervalId = setInterval(() => setTimer(prev => prev + 1), 1000);
        return () => clearInterval(intervalId);
    }, [isRunning]);

    useEffect(() => {
        const previousTitle = document.title;
        document.title = "Timer: " + timer;
        return () => { document.title = previousTitle; };
    }, [timer]);

    return (
        <section>
            <h2>Timer: {timer}</h2>
            <button disabled={isRunning} onClick={() => setIsRunning(true)}>Start Timer</button>
            <button disabled={!isRunning} onClick={() => setIsRunning(false)}>Stop Timer</button>
            <button onClick={() => { setIsRunning(false); setTimer(0); }}>Reset</button>
        </section>
    );
}
