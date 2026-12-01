// Returns a version of `callback` that runs only after `delay` ms have passed
// without a new call. For on-the-fly search
export function debounce(callback, delay) {
  let timerId;

  const debounced = (...args) => {
    clearTimeout(timerId);// clears previous call
    timerId = setTimeout(() => callback(...args), delay);
  };
  //cancels the waiting call when the user presses "Find"
  debounced.cancel = () => clearTimeout(timerId);

  return debounced;
}