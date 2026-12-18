import { useState } from 'react';


function Clickcounter() {
    const [counter, setCounter] = useState(0);
    const handleClick = (e) => {
        setCounter(prev => prev + 1);
    };
    return (<button onClick={handleClick}>Clicked({counter})</button>);
}

export default Clickcounter;