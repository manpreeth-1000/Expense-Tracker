import React, { useState } from "react";
import "./ExpenseContainer.css";

const ExpenseContainer = ({ tags, addExpense }) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleChange = (e) => {
    setSelectedOption(e.target.value);
  };
  const handleAddExpense = () => {
    if (name && selectedOption && amount && name.trim() !== "") {
      const timestamp = new Date().toLocaleString();
      addExpense({
        name: name,
        amount: amount,
        tag: selectedOption,
        time: timestamp,
      });
      setAmount("");
      setName("");
      setSelectedOption("");
    }
  };
  return (
    <div className="expense-container">
      <h1>Create Expense</h1>
      <div className="expense-name-amount-container">
        <div className="expense-name">
          <p>Expense name</p>
          <input
            type="text"
            placeholder="Enter expense"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-box"
          />
        </div>
        <div className="expense-name">
          <p>Amount</p>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-box"
          />
        </div>
      </div>

      <label>
        <p>Select Tag</p>
      </label>
      <select
        value={selectedOption}
        onChange={handleChange}
        className="select-style"
      >
        <option value="" hidden>
          Tags
        </option>
        {tags.map((tag, index) => (
          <option key={index} value={tag}>
            {tag}
          </option>
        ))}
      </select>
      <p>
        <button onClick={handleAddExpense} className="button">
          Add Expense
        </button>
      </p>
    </div>
  );
};

export default ExpenseContainer;
