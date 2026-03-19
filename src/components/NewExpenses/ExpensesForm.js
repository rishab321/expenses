import React,{useState} from "react";
import "./ExpensesForm.css";
function ExpensesForm(props) {

const [enterTitle, setEnterTitle] = useState('');
const [enterAmount, setEnterAmount] = useState('');
const [enterDate, setEnterDate] = useState('');


    function titleChangeHandler(event){
        setEnterTitle(event.target.value)
    }
    function amountChangeHandler(event){
       setEnterAmount(event.target.value)
    }
    function dateChangeHandler(event){
        setEnterDate(event.target.value)
    }
      function submitHandler(event){  
        event.preventDefault(); 

        const expenseData = {
            title:enterTitle,
            amount:enterAmount,
            date: new Date(enterDate)
        }
        props.onsaveExpensesData(expenseData);
        console.log(expenseData);

            setEnterTitle('');
            setEnterAmount('');
            setEnterDate('');
    }


    return (
        <div className="expense-form">
            <form onSubmit={submitHandler}>
                <div className="form-control">
                    <label>Title</label>
                    <input type="text" value={enterTitle} onChange={titleChangeHandler}/>
                </div>

                <div className="form-control">
                    <label>Amount</label>
                    <input type="number" value={enterAmount} onChange={amountChangeHandler} />
                </div>

                <div className="form-control">
                    <label>Date</label>
                    <input type="date" value={enterDate} onChange={dateChangeHandler} />
                </div>

                <div className="form-actions">
                    <button type="submit">Add Expense</button>
                </div>  
                              
            </form>          
        </div>
    );           
}

export default ExpensesForm;