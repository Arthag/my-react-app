import { useState } from 'react';
import '../lightbulb.css'

function Lightbulb(){

    const [lightbulbState, setLightbulbState] = useState(false);
    const handleClick = () =>{
        setLightbulbState(prev => prev? false:true);
    };
    return <>
      <button onClick={handleClick} className="m-3">Turn {lightbulbState ? 'off':'on' }</button>
      <div className={`container ${lightbulbState ? "night" : ""}`}>
      <div className="bulb-light">
        <div id="light" />
        <div id="bulb">
          <div className="bulb-top">
            <div className="reflection" />
          </div>
          <div className="bulb-middle-1" />
          <div className="bulb-middle-2" />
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