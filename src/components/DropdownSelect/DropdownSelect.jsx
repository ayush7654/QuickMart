
import { useState, useRef, useEffect } from "react";
import "./DropdownSelect.css";

const DropdownSelect = ({
  options = [],
  value,
  onChange,
  placeholder = "Select an option",
  labelKey = "label",
  valueKey = "value",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpwards, setOpenUpwards] = useState(false);

  const selectRef = useRef(null);

  // Determine dropdown direction
  const handleOpen = () => {
    if (!isOpen) {
      const rect = selectRef.current.getBoundingClientRect();
      const screenMiddle = window.innerHeight / 2;

      setOpenUpwards(rect.top > screenMiddle);
    }

    setIsOpen((prev) => !prev);
  };

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Get selected option
  const selectedOption = options.find(
    (option) => option[valueKey] === value
  );

  const handleSelect = (option) => {
    onChange(option[valueKey]);
    setIsOpen(false);
  };

  return (
    <div className="custom-select" ref={selectRef}>

      <button
        type="button"
        className={`select-trigger ${isOpen ? "active" : ""}`}
        onClick={handleOpen}
      >
        <span>
          {selectedOption
            ? selectedOption[labelKey]
            : placeholder}
        </span>

        <span className={`select-arrow ${isOpen ? "rotated" : ""}`}>
          ▾
        </span>
      </button>

      <div
        className={`select-dropdown ${
          isOpen ? "open" : ""
        } ${openUpwards ? "open-up" : "open-down"}`}
      >
        {options.map((option) => (
          <button
            type="button"
            key={option[valueKey]}
            className={`select-option ${
              value === option[valueKey] ? "selected" : ""
            }`}
            onClick={() => handleSelect(option)}
          >
            {option[labelKey]}
          </button>
        ))}
      </div>

    </div>
  );
};

export default DropdownSelect;
