const morgan = require("morgan");
const cors = require("cors");

module.exports = {
    use_morgan: morgan("dev"),
    use_cors: cors(),
}