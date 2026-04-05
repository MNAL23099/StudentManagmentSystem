import React from "react";

const Card = ({ children, title }) => {
  return (
    <div
      className="card shadow-sm mb-4"
      style={{
        background: `linear-gradient(135deg, ${getComputedStyle(
          document.documentElement
        )
          .getPropertyValue("--card-bg")
          .trim()}, #f9f9f9)`,
      }}
    >
      <div className="card-body p-4">
        <h5 className="card-title text-primary fw-bold">{title}</h5>
        {children}
      </div>
    </div>
  );
};

export default Card;
