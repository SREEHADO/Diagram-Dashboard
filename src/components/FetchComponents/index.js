// src/services/api.js
 const fetchComponents = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Resistor" },
        { id: 2, name: "Capacitor" },
        { id: 3, name: "Diode" },
        { id: 4, name: "Transistor" }
      ]);
    }, 500); // Simulate network delay
  });
};
export default fetchComponents