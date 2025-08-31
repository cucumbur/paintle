import { useState } from "react";
import "./styles.css";

export default function ShareModal({ show, handleClose, children }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <span class="close" onClick={handleClose}>
          &times;
        </span>
        {children}
      </div>
    </div>
  );
}
