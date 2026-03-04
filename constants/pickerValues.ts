export const imperialFeetPickerValues = [
  { label: "3 ft", value: 3 },
  { label: "4 ft", value: 4 },
  { label: "5 ft", value: 5 },
  { label: "6 ft", value: 6 },
  { label: "7 ft", value: 7 },
  { label: "8 ft", value: 8 }
];

export const imperialInchPickerValues = [
  { label: "1 in", value: 1 },
  { label: "2 in", value: 2 },
  { label: "3 in", value: 3 },
  { label: "4 in", value: 4 },
  { label: "5 in", value: 5 },
  { label: "6 in", value: 6 },
  { label: "7 in", value: 7 },
  { label: "8 in", value: 8 },
  { label: "9 in", value: 9 },
  { label: "10 in", value: 10 },
  { label: "11 in", value: 11 }
];

export const imperialWeightPickerValues = Array.from({ length: 431 }, (_, i) => {
  const value = i + 70;
  return { label: `${value} lbs`, value };
});

export const metricHeightPickerValues = Array.from({ length: 186 }, (_, i) => {
  const value = i + 55;
  return { label: `${value} cm`, value };
});

export const metricWeightPickerValues = Array.from({ length: 141 }, (_, i) => {
  const value = i + 40;
  return { label: `${value} kg`, value };
});

export function generateWeightRange(userWeight, goal, unit) {
  let min, max, range;

  if (goal === "gain") {
    min = userWeight;
    max = userWeight + 35;
    range = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  } else if (goal === "lose") {
    min = Math.max(0, userWeight - 35);
    max = userWeight;
    range = Array.from({ length: max - min + 1 }, (_, i) => max - i); // descending
  } else {
    range = [];
  }

  return range.map(value => ({ label: `${value}${unit === 'imperial' ? 'lbs' : 'kg'}`, value }));
}

// export const monthPickerValues = Array.from({ length: 12 }, (_, i) => {
//   const month = i + 1;
//   return { label: `${month}`, value: month };
// });

// const currentYear = new Date().getFullYear();
// export const yearPickerValues = Array.from({ length: currentYear - 1899 }, (_, i) => {
//   const year = 1900 + i;
//   return { label: `${year}`, value: year };
// });

// export function generateDayPickerValues(month, year) {
//   // JavaScript months are 0-indexed for Date, but we assume month input is 1-12
//   const daysInMonth = new Date(year, month, 0).getDate(); 
//   // e.g., new Date(2026, 2, 0) → 28 days in Feb 2026

//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const day = i + 1;
//     return { label: `${day}`, value: day };
//   });
// }