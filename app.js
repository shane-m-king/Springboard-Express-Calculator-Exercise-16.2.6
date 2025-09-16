const express = require("express");
const app = express();

const { formatNums, calcMode, calcMean, calcMedian } = require("./functions");

app.get("/mean", (req, res, next) => {
  try {
    const nums = formatNums(req.query.nums);
    const value = calcMean(nums);
    return res.json({ response: { operation: "mean", value } });
  } catch (err) {
    return next(err);
  }
});

app.get("/median", (req, res, next) => {
  try {
    const nums = formatNums(req.query.nums);
    const value = calcMedian(nums);
    return res.json({ response: { operation: "median", value } });
  } catch (err) {
    return next(err);
  }
});

app.get("/mode", (req, res, next) => {
  try {
    const nums = formatNums(req.query.nums);
    const value = calcMode(nums);
    return res.json({ response: { operation: "mode", value } });
  } catch (err) {
    return next(err);
  }
});

app.use((req, res, next) => {
  const err = new Error("Not Found");
  err.status = 404;
  next(err);
});

app.use((err, req, res, next) => {
  const status = err.status || 400;
  return res.status(status).json({
    error: {
      message: err.message,
      status: status,
    },
  });
});

app.listen(3000, () => {
  console.log("App started on Port 3000");
});
