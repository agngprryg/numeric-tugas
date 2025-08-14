import { useState } from "react";
import "./App.css";

// Available mathematical functions
const MATH_FUNCTIONS = {
  polynomial: {
    func: (x) => x ** 3 - 2 * x + 5,
    derivative: (x) => 3 * x ** 2 - 2,
    name: "x³-2x+5",
    latex: "x^3 - 2x + 5",
  },
};

function App() {
  // Function to calculate the derivative approximations
  function calculateDerivative(f, df, x, h) {
    const exactDerivative = df(x);

    // Forward difference
    const forwardDiff = (f(x + h) - f(x)) / h;
    const forwardError =
      exactDerivative !== 0
        ? Math.abs((forwardDiff - exactDerivative) / exactDerivative)
        : Math.abs(forwardDiff - exactDerivative);

    // Central difference
    const centralDiff = (f(x + h) - f(x - h)) / (2 * h);
    const centralError =
      exactDerivative !== 0
        ? Math.abs((centralDiff - exactDerivative) / exactDerivative)
        : Math.abs(centralDiff - exactDerivative);

    // Backward difference
    const backwardDiff = (f(x) - f(x - h)) / h;
    const backwardError =
      exactDerivative !== 0
        ? Math.abs((backwardDiff - exactDerivative) / exactDerivative)
        : Math.abs(backwardDiff - exactDerivative);

    return {
      h,
      maju: forwardDiff,
      errorMaju: forwardError,
      tengah: centralDiff,
      errorTengah: centralError,
      mundur: backwardDiff,
      errorMundur: backwardError,
    };
  }

  // State for the input values
  const [xValue, setXValue] = useState(1.0);
  const [initialH, setInitialH] = useState(0.1);
  const [numSteps, setNumSteps] = useState(10);
  const [selectedFunction, setSelectedFunction] = useState("custom");
  const [results, setResults] = useState([]);
  const [customFunc, setCustomFunc] = useState("x => x**2");
  const [customDerivative, setCustomDerivative] = useState("x => 2*x");

  // Function to handle calculation
  const handleCalculate = () => {
    const newResults = [];
    let currentH = initialH;

    // Get the selected function or use custom function
    let func, derivative;
    if (selectedFunction === "custom") {
      try {
        func = eval(customFunc);
        derivative = eval(customDerivative);
      } catch (e) {
        alert("Invalid custom function. Using default sin(x) instead.");
        func = MATH_FUNCTIONS.sin.func;
        derivative = MATH_FUNCTIONS.sin.derivative;
      }
    } else {
      func = MATH_FUNCTIONS[selectedFunction].func;
      derivative = MATH_FUNCTIONS[selectedFunction].derivative;
    }

    for (let i = 0; i < numSteps; i++) {
      newResults.push(calculateDerivative(func, derivative, xValue, currentH));
      currentH /= 2; // Halve h for each step
    }

    setResults(newResults);
  };

  // Function to reset all inputs
  const handleReset = () => {
    setXValue(1.0);
    setInitialH(0.1);
    setNumSteps(10);
    setSelectedFunction("sin");
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Numerical Differentiation Calculator
        </h1>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Parameters
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Function:
              </label>
              <select
                value={selectedFunction}
                onChange={(e) => setSelectedFunction(e.target.value)}
                className="w-full text-black px-3 py-2 border border-gray-300 rounded-md"
              >
                {Object.keys(MATH_FUNCTIONS).map((key) => (
                  <option key={key} value={key}>
                    {MATH_FUNCTIONS[key].name}
                  </option>
                ))}
                <option value="custom">Custom</option>
              </select>
            </div> */}

            {selectedFunction === "custom" && (
              <>
                {/* <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Custom f(x):
                  </label>
                  <input
                    type="text"
                    value={customFunc}
                    onChange={(e) => setCustomFunc(e.target.value)}
                    className="w-full text-black px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="x => x**2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Custom f'(x):
                  </label>
                  <input
                    type="text"
                    value={customDerivative}
                    onChange={(e) => setCustomDerivative(e.target.value)}
                    className="w-full text-black px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="x => 2*x"
                  />
                </div> */}
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                x value:
              </label>
              <input
                type="number"
                value={xValue}
                onChange={(e) => setXValue(parseFloat(e.target.value))}
                className="w-full text-black px-3 py-2 border border-gray-300 rounded-md"
                step="0.1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Initial h value:
              </label>
              <input
                type="number"
                value={initialH}
                onChange={(e) => setInitialH(parseFloat(e.target.value))}
                className="w-full text-black px-3 py-2 border border-gray-300 rounded-md"
                step="0.01"
                min="0.000001"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Number of steps:
              </label>
              <input
                type="number"
                value={numSteps}
                onChange={(e) => setNumSteps(parseInt(e.target.value))}
                className="w-full text-black px-3 py-2 border border-gray-300 rounded-md"
                min="1"
                max="20"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCalculate}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              Calculate
            </button>
            <button
              onClick={handleReset}
              className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {results.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Results for f(x) ={" "}
              {selectedFunction === "custom"
                ? customFunc
                : MATH_FUNCTIONS[selectedFunction].name}
              at x = {xValue}
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full text-black bg-white rounded-lg overflow-hidden">
                <thead className="bg-blue-500 text-white">
                  <tr>
                    <th className="px-4 py-2 whitespace-nowrap">
                      Step Size (h)
                    </th>
                    <th className="px-4 py-2 whitespace-nowrap">
                      Forward Diff
                    </th>
                    <th className="px-4 py-2 whitespace-nowrap">
                      Forward Error (%)
                    </th>
                    <th className="px-4 py-2 whitespace-nowrap">
                      Central Diff
                    </th>
                    <th className="px-4 py-2 whitespace-nowrap">
                      Central Error (%)
                    </th>
                    <th className="px-4 py-2 whitespace-nowrap">
                      Backward Diff
                    </th>
                    <th className="px-4 py-2 whitespace-nowrap">
                      Backward Error (%)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b hover:bg-gray-100 ${
                        i % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      <td className="px-4 py-2 text-center">
                        {row.h.toExponential(4)}
                      </td>
                      <td className="px-4 py-2 text-center">
                        {row.maju.toFixed(10)}
                      </td>
                      <td className="px-4 py-2 text-center">
                        {(row.errorMaju * 100).toFixed(6)}%
                      </td>
                      <td className="px-4 py-2 text-center">
                        {row.tengah.toFixed(10)}
                      </td>
                      <td className="px-4 py-2 text-center">
                        {(row.errorTengah * 100).toFixed(6)}%
                      </td>
                      <td className="px-4 py-2 text-center">
                        {row.mundur.toFixed(10)}
                      </td>
                      <td className="px-4 py-2 text-center">
                        {(row.errorMundur * 100).toFixed(6)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
