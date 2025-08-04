import React, { useState } from "react";
import "./TagContainer.css";

const TagContainer = ({ addTag, addMaxExpenseForTag }) => {
  const [tagName, setTagName] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const handleAddTag = () => {
    if (tagName.trim() !== "") {
      addTag(tagName);
      addMaxExpenseForTag({ tagName: maxAmount });
      setTagName("");
      setMaxAmount("");
    }
  };
  return (
    <div className="tag-container">
      <h1>Create Tag</h1>
      <p>Tag name</p>
      <input
        type="text"
        value={tagName}
        onChange={(e) => setTagName(e.target.value)}
        placeholder="Enter tag name"
        className="input-boxT"
      />
      <p>Max target amount</p>
      <input
        type="number"
        value={maxAmount}
        onChange={(e) => setMaxAmount(e.target.value)}
        placeholder="Enter max amount"
        className="input-boxT"
      />
      <p>
        <button onClick={handleAddTag} className="buttonT">
          Add Tag
        </button>
      </p>
    </div>
  );
};

export default TagContainer;
