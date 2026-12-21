import { useState } from 'react';
import '../lightbulb.css'

function Lightbulb(){

    const [lightbulbState, setLightbulbState] = useState(false);
    const [lightbulbOnCounter, setLightbulbOnCounter] = useState(0);
    
    const handleClick = () =>{
        if(lightbulbOnCounter > 9){
            setLightbulbState(false);
            return alert('10 times the light went on, click on the number in the bulb to reset it and get 10 more times.');
        }
        //State is false atm and becomes true at the end of the handleClick, so it just counts the "on"
        !lightbulbState ? setLightbulbOnCounter(prev => prev+1):'';
        setLightbulbState(prev => prev? false:true);
        console.log(lightbulbOnCounter);
    };
    return <>
      <button onClick={handleClick} className="m-3">
        {lightbulbOnCounter > 9 ? 'Locked' : lightbulbState ? 'Turn off' : 'Turn on'}
      </button>
      <div className={`container ${lightbulbState ? "night" : ""}`}>
      <div className="bulb-light">
        <div id="light" />
        <div id="bulb">
          <div className="bulb-top">
            <div id='bulbStatus' className={lightbulbOnCounter < 10 || lightbulbState ? "reflection" : "cracked"} />
          </div>
          <div className="bulb-middle-1" />
          <div className="bulb-middle-2">
            <div onClick={() => setLightbulbOnCounter(0)}>{lightbulbOnCounter}</div>
          </div> 
          <div className="bulb-middle-3" />
          <div className="bulb-bottom" />
        </div>

        <div id="base">
          <div className="screw-top" />
          <div className="screw-a" />
          <div className="screw-b" />
          <div className="screw-a" />
          <div className="screw-b" />
          <div className="screw-a" />
          <div className="screw-b" />
          <div className="screw-c" />
          <div className="screw-d" />
        </div>
      </div>
    </div>
    </>;
}

export default Lightbulb;