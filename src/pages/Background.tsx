import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Background() {
  const dispatch = useDispatch();
  const darkMode = useSelector((state:any) => state.theme.darkMode);

  const toggleTheme = () => {
    dispatch({ type: "TOGGLE_THEME" });
  };

  const backgroundColor = darkMode ? "#000000" : "#ffffff";
  const textColor = darkMode ? "#ffffff" : "#000000";

  return (
    <div
      style={{
        backgroundColor: backgroundColor,
        color: textColor,
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "24px",
        transition: "all 0.3s ease",
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={toggleTheme}
        />
        {darkMode ? "Tối" : "Sáng"}
      </label>
    </div>
  );
}
