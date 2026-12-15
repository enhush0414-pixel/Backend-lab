import express from "express";
import swaggerUi from "swagger-ui-express";  
import YAML from "yaml";                      
import fs from "node:fs";                   

const app = express();
app.use(express.json());

const spec = YAML.parse(fs.readFileSync("./openapi.yaml", "utf8"));   
app.use("/docs", swaggerUi.serve, swaggerUi.setup(spec));             
app.listen(3000, () => {
    console.log("Сервер: http://localhost:3000/docs");
  });
export default app;