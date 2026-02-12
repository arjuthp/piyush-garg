const express = require('express');
const {connectMongoDb} = require('./connection')

const {logReqRes} = require("./middlewares");
const userRouter = require('./routes/user')

// const users = require('./MOCK_DATA.json');


const app = express();
const PORT = 8000;

//connect to moongoose => always returns promise .then
connectMongoDb('mongodb://127.0.0.1:27017/kahadb')
.then(console.log("Mongodb connected!"));

//middleware=> plugins
app.use(express.urlencoded({extended: false}));

app.use(logReqRes('log.txt'));

app.use(express.json()); 

//ROute section

app.use("/api/users", userRouter);
app.listen(PORT, () => console.log(`Server Started: \nhttp://localhost:${PORT}`))


//app
//server creation 
//status code
//NEXT
//NEST