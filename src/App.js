import React, { useState, useEffect } from "react";
import "./App.css";
import ExpenseContainer from "./Components/ExpenseContainer";
import TagContainer from "./Components/TagContainer";
import DisplayExpenses from "./Components/DisplayExpenses";

const App = () => {
  const [tags, setTags] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [maxAmountForTag, setMaxAmountForTag] = useState({});
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const storedTags = JSON.parse(localStorage.getItem("tags")) || [];
    const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    const storedMaxAmounts =
      JSON.parse(localStorage.getItem("maxAmountForTag")) || {};
    const totalAmount = storedExpenses.reduce(
      (sum, exp) => sum + parseFloat(exp.amount || 0),
      0
    );

    setTotalAmount(totalAmount);

    setTags(storedTags);
    setExpenses(storedExpenses);
    setMaxAmountForTag(storedMaxAmounts);
  }, []);

  const addTag = (tag) => {
    const updatedTags = [...tags, tag];
    setTags(updatedTags);
    localStorage.setItem("tags", JSON.stringify(updatedTags));
  };

  const addExpense = (expense) => {
    setTotalAmount(parseFloat(totalAmount) + parseFloat(expense.amount));
    const updatedExpenses = [...expenses, expense];
    setExpenses(updatedExpenses);
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
  };

  const addMaxExpenseForTag = (tagName, maxAmount) => {
    const updatedMax = { ...maxAmountForTag, [tagName]: maxAmount };
    setMaxAmountForTag(updatedMax);
    localStorage.setItem("maxAmountForTag", JSON.stringify(updatedMax));
  };

  const deleteExpense = (index) => {
    const expenseToDelete = expenses[index];
    setTotalAmount(
      parseFloat(totalAmount) - parseFloat(expenseToDelete.amount)
    );
    const updatedExpenses = expenses.filter((_, i) => i !== index);
    setExpenses(updatedExpenses);
    localStorage.setItem("expenses", JSON.stringify(updatedExpenses));
  };

  return (
    <div className="app-container">
      <div className="top-container">
        <div className="create-expense-container hover-effect-container">
          <ExpenseContainer tags={tags} addExpense={addExpense} />
        </div>
        <div className="create-tag-container hover-effect-container">
          <TagContainer
            addTag={addTag}
            addMaxExpenseForTag={addMaxExpenseForTag}
          />
        </div>
      </div>
      <div className="bottom-container hover-effect-container">
        <DisplayExpenses
          tags={tags}
          expenses={expenses}
          maxAmountForTag={maxAmountForTag}
          deleteExpense={deleteExpense}
          totalAmount={totalAmount}
        />
      </div>
    </div>
  );
};

export default App;
