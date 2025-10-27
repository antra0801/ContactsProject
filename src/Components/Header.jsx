import React from "react";

const Header = ({searchTerm , onSearchChange ,editingContact, onToggleForm}) => {
  return (
    <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
      <h2 className="alig">Contact Manager</h2>

      <div className="d-flex align-items-center gap-2">
        <input
          type="text"
          className="form-control form-control-sm"
          placeholder="Search contacts..."
          style={{ width: '200px' }}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
    <button className="btn btn-sm btn-primary" onClick={onToggleForm}>Add Contact</button>
      </div>
    </div>
  );
};

export default Header;
