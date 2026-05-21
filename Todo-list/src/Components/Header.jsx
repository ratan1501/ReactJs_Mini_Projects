import React from "react";
import { ListChecks } from "lucide-react";

const Header = () => {
  return (
    <div>
      <div className="mainheader">
        <h1>
          <ListChecks />
          Todo List
        </h1>
        <p>Stay organized. Get things done.</p>
      </div>

    </div>
  );
};

export default Header;
