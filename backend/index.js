const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// helper to proxy POST requests and preserve headers/body
const proxy = (path, target) => {
  app.post(path, async (req, res) => {
    try {
      const response = await axios.post(target, req.body, {
        headers: { ...req.headers },
        responseType: 'stream',
        validateStatus: () => true
      });

      // copy response status and headers
      res.status(response.status);
      Object.entries(response.headers).forEach(([k, v]) => {
        res.setHeader(k, v);
      });

      // stream the response body
      response.data.pipe(res);
    } catch (err) {
      console.error('proxy error', err.message || err);
      res.status(err.response?.status || 500).send(err.message);
    }
  });
};

proxy('/api/login', 'http://3.6.163.114/grpc/v1/log-in');
proxy('/api/get-vaults', 'http://3.6.163.114/grpc/v1/get-vaults');

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Backend wrapper listening on http://localhost:${port}`);
});
