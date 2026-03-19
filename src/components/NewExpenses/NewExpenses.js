import ExpensesForm from "./ExpensesForm";

function NewExpenses(props) {

    const SaveExpensesHandler = (enterExpensesdata) => {

        props.onAddExpensesData(enterExpensesdata);
        console.log(enterExpensesdata);
    };
    return (
        <div className="">
            <ExpensesForm
                onsaveExpensesData={SaveExpensesHandler}
            />
        </div>
    );
}

export default NewExpenses;
