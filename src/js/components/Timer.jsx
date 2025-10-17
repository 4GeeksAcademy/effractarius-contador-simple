import React, { useState, useEffect } from "react";

function Timer() {
    const [secondsElapsed, setSecondsElapsed] = useState(0);

    useEffect(() => {
        const timerId = setInterval(() => {
            setSecondsElapsed(prev => prev + 1);
        }, 1000);

        return () => clearInterval(timerId);
    }, []);

    const seconds = String(secondsElapsed).padStart(6, "0");

    return (
        <div>
            <h2 className="display-4 fw-bold text-white">
                <i className="fas fa-stopwatch me-2"></i>{seconds}
            </h2>

        </div>
    );
}

export default Timer;