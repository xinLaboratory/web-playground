import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import ezServe from "ez-serve";
import cors from "cors";

const app = express();
const PORT = 3000;

const corsConfig = {
  origin: [/^http:\/\/localhost(:[\d]+)?$/, /^http:\/\/127.0.0.1(:[\d]+)?$/],
  optionsSuccessStatus: 200,
};

app.use(cors(corsConfig));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.send("nothing here ;3");
});

app.post("/api/login", (req: Request, res: Response) => {
  const body = req.body;

  let response;

  if (body.username !== "admin" && body.password !== "admin") {
    response = {
      status: 0,
      message: "failed",
    };
  } else {
    response = {
      status: 1,
      message: "success",
      payload: {
        token: "asd",
      },
    };
  }

  res.send(response);
});

app.get("/api/login/status", (req: Request, res: Response) => {
  const headers = req.headers;
  // const body = req.body;
  let response;

  if (headers === undefined || headers === null) {
    response = {
      status: 0,
      message: "failed",
    };

    res.send(response);
    return;
  }

  if (headers.authorization !== "asd") {
    response = {
      status: 0,
      message: "failed",
    };

    res.send(response);
    return;
  }

  response = {
    status: 1,
    message: "success",
  };

  res.send(response);
});

ezServe(app, PORT);
