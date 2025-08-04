import React from "react";
import "./DisplayExpenses.css";

const DisplayExpenses = ({
  tags,
  expenses,
  maxAmountForTag,
  deleteExpense,
  totalAmount,
}) => {
  const handleDelete = (index) => {
    deleteExpense(index);
  };
  // const totalExpense = expenses.reduce(
  //   (sum, exp) => sum + parseFloat(exp.amount || 0),
  //   0
  // );

  return (
    <div>
      <h1 style={{ width: "100vw" }}>Display Expenses</h1>
      <div className="display-expenses">
        <div className="total-expenses">
          <h2>Total expenses : {parseFloat(totalAmount)}</h2>
          <table className="expense-table">
            <thead>
              <tr>
                <th style={{ width: "25%" }}>Name</th>
                <th style={{ width: "25%" }}>Amount</th>
                <th style={{ width: "20%" }}>Tag</th>
                <th style={{ width: "20%" }}>Time</th>
                <th style={{ width: "10%" }}>Delete</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length > 0 ? (
                expenses.map((expense, index) => (
                  <tr key={index}>
                    <td>{expense.name}</td>
                    <td>{expense.amount}</td>
                    <td>{expense.tag}</td>
                    <td>{expense.time}</td>
                    <td
                      onClick={() => handleDelete(index)}
                      className="delete-icon"
                    >
                      🗑️
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No expenses yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* <div className="tag-expenses" style={{ display: "flex" }}>
          <div style={{ width: "50%" }}>Hello</div>
          <div style={{ width: "50%" }}>Helo</div>
        </div> */}
      </div>
    </div>
  );
};

export default DisplayExpenses;
