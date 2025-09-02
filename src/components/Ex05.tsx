import React, { useState } from "react";

export default function Ex05() {
  const quotes = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau.",
    "Cờ bạc người không chơi là người thắng, người chơi không bao giờ thắng",
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div>
      <h3>Câu nói truyền cảm hứng hôm nay:</h3>
      <p>"{quote}"</p>
      <button onClick={getRandomQuote}>Lấy câu nói mới</button>
    </div>
  );
}
