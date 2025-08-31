export function randomNumSeeded(range, seed) {
  let seededRNG = RNG(currentDateAsInteger());

  return Math.floor(seededRNG() * range);
}

export function currentDateAsInteger() {
  let currentDate = new Date();
  let dateNum = Number(
    `${currentDate.getUTCFullYear()}${currentDate.getUTCMonth()}${currentDate.getUTCDate()}`
  );
  return dateNum;
}

// Algorithm / function from https://stackoverflow.com/a/72732727
export function RNG(seed) {
  var m = 2 ** 35 - 31;
  var a = 185852;
  var s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
}
