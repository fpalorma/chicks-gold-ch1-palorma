import type { ReactElement } from "react";
import "./SelectInput.css"
interface Props {
    label:string,
    value:string,
    handleOnClick: ()=>void,
    icon: ReactElement
}
export const SelectInput = ({label,value,handleOnClick,icon}:Props) => {
 return (
    <div className="select-container" onClick={handleOnClick}>
      <div className="select-icon">
        {icon}
      </div>
      <div className="select-texts">
        <small className="select-label">{label}</small>
        <span className="select-value">{value}</span>
      </div>
      <div className="select-arrow">▼</div>
    </div>
  );
}
