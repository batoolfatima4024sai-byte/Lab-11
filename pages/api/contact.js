import fs from "fs";
import path from "path";

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed"
    });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const filePath = path.join(
    process.cwd(),
    "data",
    "messages.json"
  );

  const messages = fs.existsSync(filePath)
    ? JSON.parse(fs.readFileSync(filePath, "utf8"))
    : [];

  messages.push({ name, email, message });

  fs.writeFileSync(
    filePath,
    JSON.stringify(messages, null, 2)
  );

  return res.status(200).json({
    message: "Message received successfully!"
  });
}