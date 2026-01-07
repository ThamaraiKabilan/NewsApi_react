import React from "react";

const NewsItem = ({ title, description, image, url }) => {
  return (
    <div
      onClick={() => window.open(url, "_blank")}
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        overflow: "hidden",
        cursor: "pointer",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      }}
    >
      <img
        src={image || "https://placehold.co/300x180"}
        alt="News"
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "12px" }}>
        <h4 style={{ fontSize: "16px", marginBottom: "8px" }}>
          {title}
        </h4>
        <p style={{ fontSize: "14px", color: "#555" }}>
          {description || "No description for this news"}
        </p>
      </div>
    </div>
  );
};

export default NewsItem;