let inputBox = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let displayStr = ""; // what user sees
let evalStr = "";    // what JS evaluates

buttons.forEach(btn => {
  btn.addEventListener("click", e => {
    let btnText = e.target.innerText;

    // Skip mode toggle buttons
    if (btn.id === "toScientific" || btn.id === "toBasic") return;

    // Equals (=)
    if (btnText === "=") {
      try {
        // Factorial handling for numbers & expressions
        let expr = evalStr.replace(/(\([^()]*\)|\d+)!/g, (match, val) => {
          return factorial(eval(val));
        });

        // Auto-close parentheses
        let openCount = (expr.match(/\(/g) || []).length;
        let closeCount = (expr.match(/\)/g) || []).length;
        while (closeCount < openCount) {
          expr += ")";
          closeCount++;
        }

        // Evaluate
        let result = eval(expr);
        if (Math.abs(result) < 1e-10) result = 0;
        result = parseFloat(result.toFixed(10));
        displayStr = result.toString();
        evalStr = result.toString();
        inputBox.value = displayStr;
      } catch {
        inputBox.value = "Error";
      }
    }

    // All Clear (AC)
    else if (btnText === "AC") {
      displayStr = "";
      evalStr = "";
      inputBox.value = "";
    }

    // Delete last
    else if (btnText === "DEL") {
      displayStr = displayStr.slice(0, -1);
      evalStr = evalStr.slice(0, -1);
      inputBox.value = displayStr;
    }

    // Scientific functions
    else if (["sin", "cos", "tan", "log", "ln", "√"].includes(btnText)) {
      displayStr += btnText + "(";
      let funcMap = {
        "sin": "Math.sin(toRadians(",
        "cos": "Math.cos(toRadians(",
        "tan": "Math.tan(toRadians(",
        "log": "Math.log10(",
        "ln": "Math.log(",
        "√": "Math.sqrt("
      };
      evalStr += funcMap[btnText];
      inputBox.value = displayStr;
    }

    // Constants with auto multiplication
    else if (btnText === "π") {
      if (/[0-9)]$/.test(displayStr)) {
        displayStr += "×π";
        evalStr += "*Math.PI";
      } else {
        displayStr += "π";
        evalStr += "Math.PI";
      }
      inputBox.value = displayStr;
    }
    else if (btnText === "e") {
      if (/[0-9)]$/.test(displayStr)) {
        displayStr += "×e";
        evalStr += "*Math.E";
      } else {
        displayStr += "e";
        evalStr += "Math.E";
      }
      inputBox.value = displayStr;
    }

    // Power
    else if (btnText === "xʸ" || btnText === "^") {
      displayStr += "^";
      evalStr += "**";
      inputBox.value = displayStr;
    }

    // Factorial
    else if (btnText === "x!") {
      displayStr += "!";
      evalStr += "!";
      inputBox.value = displayStr;
    }

    // Operators mapping
    else if (btnText === "−") {
      displayStr += "−";
      evalStr += "-";
      inputBox.value = displayStr;
    }
    else if (btnText === "×") {
      displayStr += "×";
      evalStr += "*";
      inputBox.value = displayStr;
    }
    else if (btnText === "÷") {
      displayStr += "÷";
      evalStr += "/";
      inputBox.value = displayStr;
    }

    // Percentage
    else if (btnText === "%") {
      displayStr += "%";
      evalStr += "/100";
      inputBox.value = displayStr;
    }

    // Default (numbers, dot, brackets, etc.)
    else {
      displayStr += btnText;
      evalStr += btnText;
      inputBox.value = displayStr;
    }
  });
});

// Mode switch handlers
const basic = document.getElementById("basicCalc");
const sci = document.getElementById("sciCalc");
const calcBox = document.querySelector(".calculator");

document.getElementById("toScientific").addEventListener("click", () => {
  calcBox.classList.add("flip");
  setTimeout(() => {
    basic.classList.add("hidden");
    sci.classList.remove("hidden");
    calcBox.classList.remove("flip");
  }, 250); // switch at halfway
});

document.getElementById("toBasic").addEventListener("click", () => {
  calcBox.classList.add("flip");
  setTimeout(() => {
    sci.classList.add("hidden");
    basic.classList.remove("hidden");
    calcBox.classList.remove("flip");
  }, 250); // switch at halfway
});



// Degrees to radians
function toRadians(deg) {
  return deg * (Math.PI / 180);
}

// Factorial
function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  let fact = 1;
  for (let i = 2; i <= n; i++) fact *= i;
  return fact;
}