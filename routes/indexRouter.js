const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


const { Router } = require("express");
const indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("index", { title:"Mini MesssageBoard", messages: messages });
});

indexRouter.get("/new", (req, res) => {
  res.render("form", { title:"Mini MesssageBoard", messages: messages });
});

indexRouter.get("/index/:id", (req, res) => {
  const message = messages[req.params.id]
  res.render("details", { title:"Mini MesssageBoard", message: message });
});

indexRouter.post("/new", (req, res) => {
  const userName = req.body.userName;
  const messageText = req.body.messageText;
  messages.push({ text: messageText, user: userName, added: new Date() });
  res.redirect("/");
});

module.exports = indexRouter;