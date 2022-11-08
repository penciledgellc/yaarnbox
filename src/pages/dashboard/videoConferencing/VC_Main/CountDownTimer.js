
import React from 'react';

function CountDownTimer({duration}) {
    const {hours,minutes,seconds} = duration;
    const [[hrs, mins, secs], setTime]  = React.useState([hours,minutes,seconds])

    const tick = () => {
        if (hrs === 0 && mins === 0 && secs === 0) 
            reset()
        else if (mins === 0 && secs === 0) {
            setTime([hrs - 1, 59, 59]);
        } else if (secs === 0) {
            setTime([hrs, mins - 1, 59]);
        } else {
            setTime([hrs, mins, secs - 1]);
        }
    };

    const reset = () => setTime([parseInt(hours), parseInt(minutes), parseInt(seconds)]);

    React.useEffect(() => {
        const timerId = setInterval(() => tick(), 1000);
        return () => clearInterval(timerId);
    });

    return (
             <span style={{fontWeight:"500",color:"black"}}>{`Time left:\n${hrs.toString().padStart(2, '0')}:${mins
            .toString()
            .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`}</span> 
    );
}

export default CountDownTimer;