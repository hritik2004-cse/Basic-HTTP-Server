import type { ServerResponse, IncomingMessage } from "http";

export const sendService = async (
  res: ServerResponse,
  status: number,
  data: unknown,
) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
};

export const getBodyService = async (req: IncomingMessage): Promise<any> => {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error: unknown) {
        if (error instanceof Error) {
          reject(error);
        }
      }
    });

    req.on("error", reject);
  });
};
