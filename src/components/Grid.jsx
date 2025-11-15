import React, { useState } from 'react';
import Cell from '../components/Cell'
import '../styles/Grid.css'
   const Grid = ({ grid, toggle }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="wrapper">

    <div className="grid">
      {grid.map((row, i) => (
        <div key={i} className="row">
          {row.map((cell, j) => (
            <Cell
              key={`${i}-${j}`}
              alive={cell}
              onClick={() => toggle(i, j)}
            />
          ))}
        </div>
      ))}
    </div>
    </div>
  );
};

export default Grid