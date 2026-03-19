import React,{useState} from "react";
import ExpenseItem from "./ExpenseItem";

function Expense(props){

    return(
        <div>
        <h2>let get started</h2>
 
          <div className="expenses">
        {props.item.map((expense, index) => (
          <ExpenseItem
            key={index}
            date={new Date(expense.date)}
            title={expense.title}
            amount={expense.amount}
          />
        ))}
      </div>
    </div>
        
    )
}

export default Expense;