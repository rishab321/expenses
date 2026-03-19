import { useState } from "react";
import "./ExpenseItem.css";

function ExpenseItem(props) { 
   
  return (
    <div className="expense-item">
      <div>{props.date.toDateString()}</div>
      <div className="expense-item_description">
        <h2>{props.title}</h2>
        <div className="expense-item_price">${props.amount}</div>
      </div>
         {/* <input type="text" value={newtitle} onChange={changeHandle} />
          <button onClick={clickHandle}>change</button> */}
    </div>
  );
}

export default ExpenseItem;
