import React, { useEffect, useState } from "react";
import moviesListArr from "./List";
import Card from "./Card";

function Movies() {
  const [list, setlist] = useState(moviesListArr);
  const [textBoxValue, settextBoxValue] = useState("");

  const res = list.map((item, ind) => (
    <Card
      key={ind}
      name={item.title}
      img={item.poster}
      rat={item.rating}
    />
  ));

  useEffect(() => {
    const interval = setTimeout(() => {
      const filteredList = moviesListArr.filter(item =>
        item.title.toLowerCase().includes(textBoxValue.toLowerCase())
      );

      setlist(filteredList);
    }, 1000);

    return () => clearTimeout(interval);
  }, [textBoxValue]);

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Search"
          style={{
            width: "500px",
            height: "50px",
            fontSize: "2rem",
            marginTop: "50px",
            marginBottom: "50px",
          }}
          onChange={(e) => settextBoxValue(e.target.value)}
        />
      </div>

      <div className="container">{res}</div>
    </div>
  );
}

export default Movies;
