const express = require("express"),
  app = express();
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");
const http = require("http");
const twilio = require("twilio");
const { yaarnSocketIO, getAirtime } = require("./utils/user");


dotenv.config({ path: "./config.env" });


app.use(express.static(path.join(__dirname, 'public')));
//  console.log(path.join(__dirname,'public/uploads'))
const server = http.createServer(app);



let connectedUsers = [];
let rooms = [];


// app.set(yaarnSocketIO,io)
require("./startup/cors")(app);
const io = require('socket.io')(server,{
  cors:{
    origin: "*",
    methods: ["GET", "POST"],
  }
})

require("./startup/logging")();
require("./startup/routes")(app,io);
require("./startup/config")();
require("./startup/db")();
require("./startup/prod")(app);
require("./startup/socket")(io)
//require("./jobs/subscription")()

// app.get("/api/airtime",async (req,res)=>{
//   const customer = "07052152823"
//   // const customer = "+2348171263283"

//     const data = await getAirtime(50,customer)
//     if(!data.data) {
//       console.log(data)
//       return res.status(500).send('Something went wrong!')}
//  else{
//   console.log(data)
//    return res.status(200).send('Successfully redeem points!')}
// })

// create route to check if room exists
// app.get("/api/room-exists/:roomId", (req, res) => {
//   const { roomId } = req.params;
//   console.log(rooms)
//   const room = rooms.find((room) => room.id === roomId);

//   if (room) {
//     // send reponse that room exists
//     if (room.connectedUsers.length > 3) {
//       return res.send({ roomExists: true, full: true });
//     } else {
//       return res.send({ roomExists: true, full: false });
//     }
//   } else {
//     // send response that room does not exists
//     return res.send({ roomExists: false });
//   }
// });

 app.get("/api/get-turn-credentials",  async (req, res) => {
  const accountSid = "ACc981a853e08da6f08557739a067ff8af";
  const authToken = "ad83dd14f8cde65e81cf36e3cc13b49c";

  const client = twilio(accountSid, authToken);

  // res.send({ token: null });
  // try {
  //    client.tokens.create().then((token) => {
  //     console.log("twillio-token-->",token)
  //     res.send({ token });
  //   });
  // } catch (err) {
  //   console.log("error occurred when fetching turn server credentials");
  //   console.log(err);
  //   res.send({ token: null });
  // }

 const token = await client.tokens.create()
 console.log("twillio-token-->",token)
 if(!token){
  return res.send({token:null})
 }else{
  return res.send({token})
 }
});


const port = process.env.PORT || 6777;
server.listen(port, () =>
  console.log(`info: Listening on port ${port} ...`)
);


// module.exports = server;
