const cors = require("cors");
const morgan = require("morgan")

module.exports = function (app) {
  app.use(cors({
    credentials: true,
    origin: [process.env.DEV_FRONTEND_URL, process.env.PROD_FRONTEND_URL]
  }));
  app.use(morgan('dev'))
};
