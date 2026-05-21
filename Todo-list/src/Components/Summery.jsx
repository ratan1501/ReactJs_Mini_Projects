import React from "react";
import {Eraser} from 'lucide-react'

const Summery = () => {
  return (
    <div className="summary">
      <div>
        <h3>Total: 2</h3>
        <h3>Total: 3</h3>
        <h3>Total: 4</h3>
      </div>
      <div className="clear-btn">
        <button>
            Clear Completed <Eraser />
        </button>
      </div>
    </div>
  );
};

export default Summery;
