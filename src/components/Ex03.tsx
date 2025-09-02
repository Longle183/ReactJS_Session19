import React, { useRef, useState } from "react";

export default function Ex03() {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    renderCount.current++;
  };

  return (
    <div>
      <h2>Component Render Counter</h2>
      <div>
        <label htmlFor="">Input: </label>
        <input type="text" onChange={handleChange} />
        <p>Component đã render: {renderCount.current} lần</p>
      </div>
    </div>
  );
}
