const login = (req, res, next) => {
  console.log(`iam first middleware`);
  next();
};

app.get("/", (req, res) => {
  res.send("Welcome to my website");
});

module.exports = login;
