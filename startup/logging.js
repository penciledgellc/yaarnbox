require("express-async-errors");


module.exports = function () {
  //catch unexpected exceptions
  process.on("uncaughtException", (ex) => {
    console.log("WE GOT AN UNCAUGHT EXCEPTION", ex);
  });

  //catch unhandled rejections
  process.on("unhandledRejection", (ex) => {
    console.log("WE GOT AN UNHANDLED REJECTION", ex);
  });
}
