const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(express.json());

const OFFICIAL_EMAIL = "manan0729.be23@chitkara.edu.in";

/* HEALTH API */
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL,
  });
});

/* HELPER FUNCTIONS */
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

/* MAIN API */
app.post("/bfhl", (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({ is_success: false });
    }

    const key = keys[0];
    const value = body[key];
    let result;

    if (key === "fibonacci") {
      if (typeof value !== "number" || value <= 0)
        return res.status(400).json({ is_success: false });

      let fib = [0, 1];
      for (let i = 2; i < value; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
      }
      result = fib.slice(0, value);
    } else if (key === "prime") {
      if (!Array.isArray(value))
        return res.status(400).json({ is_success: false });

      result = value.filter(isPrime);
    } else if (key === "lcm") {
      result = value.reduce((a, b) => lcm(a, b));
    } else if (key === "hcf") {
      result = value.reduce((a, b) => gcd(a, b));
    } else if (key === "AI") {
      result = value;
    } else {
      return res.status(400).json({ is_success: false });
    }

    res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data: result,
    });
  } catch {
    res.status(500).json({ is_success: false });
  }
});

/* START SERVER */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
