import React, { useEffect } from "react";

const PaginateButton = ({ range, setPage, page, slice }) => {
  useEffect(() => {
    if (slice.length < 1 && page !== 1) {
      setPage(page - 1);
    }
  }, [slice, page, setPage]);
  return (
    <div className="tableFooterX">
      {range.map((el, index) => (
        <button
          key={index}
          className={`buttonX ${
            page === el ? "activeButtonX" : "inactiveButtonX"
          }`}
          onClick={() => setPage(el)}
        >
          {el}
        </button>
      ))}
    </div>
  );
};

export default PaginateButton;
