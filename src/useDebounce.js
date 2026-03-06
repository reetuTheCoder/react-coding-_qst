import React, { useRef } from "react";

const useDebounce = (fn, delay) => {
  let timeRef = useRef(null);

  // let value = timeRef.current;

  const debounce = (...agrs) => {
    if (timeRef.current) {
      clearTimeout(timeRef.current);
    }
    timeRef.current = setTimeout(() => {
      fn(...agrs);
    }, delay);
  };

  return debounce;
};

export default useDebounce;
