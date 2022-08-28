const cors = require("cors");
const morgan = require("morgan")

module.exports = function (app) {
  app.use(cors());
  app.use(morgan('dev'))
};
