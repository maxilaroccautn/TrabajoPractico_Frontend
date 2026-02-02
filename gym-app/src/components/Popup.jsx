import React from "react";
import "./Popup.css";

function Popup(props) {
   return (props.trigger) ? (
        <div className="popup">
            <div className="popup-inner" style={{color: "#D7FB00", textAlign: "center", fontWeight: "bold"}}>
                <button 
                className="close-btn" 
                onClick={() => props.setTrigger(false)}
                />
                <div className="children">
                    {props.children}
                </div>            
            </div>
        </div>    
   ) : "";
}

export default Popup;