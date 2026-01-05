import React from 'react';
import './RegistrationForm.css';

const RegistrationForm = ({ onClose }) => {
  return (
    <div className="popup">
      <div className="popup-inner">
        <h2>Online Registration</h2>
        <form>
          <label>
            Name:
            <input type="text" name="name" />
          </label>
          <label>
            Email:
            <input type="email" name="email" />
          </label>
          <label>

            Course Name:

            <input type="whatsaap" name="whatsaap" />
          </label>
          <label>
            Mobile:
            <input type="mobile" name="mobile" />
          </label>
          <button type="submit">Submit</button>
          <button type="button" id="close-button" onClick={onClose}>Close</button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;