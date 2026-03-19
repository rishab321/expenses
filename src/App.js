import React,{useState,useEffect} from "react";
import "./App.css";
// import ExpenseItem from "./components/ExpenseItem";
import Expense from "./components/Expense";
import NewExpenses from "./components/NewExpenses/NewExpenses";


let dummy_expense = [];


function App() {   
    
    const [expenses, setExpenses] = useState(dummy_expense);

    const fetchExpenses = () => {
      fetch("https://localhost:7026/api/expenses")
    .then((response) => response.json())
    .then((result) => {
      const updatedExpenses = result.map(item => ({
        id: item.id,
        title: item.title,
        amount: item.amount,
        date: new Date(item.expenseDate) 
      }));

      setExpenses(updatedExpenses);
    })
    .catch((error) => {
      console.error("Error:", error);
    });
    }
     useEffect(() => {
       fetchExpenses();
}, []);

    const AddExpensesHandler = async (expense) => {
  try {
    // ✅ Add expenseDate to object
    const expenseWithDate = {
      ...expense,
      expenseDate: new Date().toISOString()
    };

    const response = await fetch("https://localhost:7026/api/expenses/Create", {
      method: "POST",
      body: JSON.stringify(expenseWithDate),
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Failed to create expense");
    }  
     fetchExpenses();
    
    // const data = await response.json();
    // console.log("Created:", data);

  } catch (error) {
    console.error("Error:", error);
  }
};
return(
    <div>       
         <NewExpenses onAddExpensesData={AddExpensesHandler}/>
        <Expense
        item = {expenses}
        />
    </div>  
    );
}


export default App;
