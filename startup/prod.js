const helmet = require("helmet");
const compression = require("compression");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");

module.exports = function (app) {
  app.use(helmet());
    app.use(compression());
    app.use(mongoSanitize())
    app.use(xss());
};
