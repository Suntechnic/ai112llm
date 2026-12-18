export const examples = {
  cURL: `curl ${window.location.origin}/v1/chat/completions \\
  -H "Authorization: Bearer $AI112_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "'"$AI112_MODEL"'",
    "messages": [{
      "role": "user",
      "content": "Как проверить сайт до запуска?"
    }]
  }'`,
  Python: `import os
from openai import OpenAI

client = OpenAI(base_url="${window.location.origin}/v1",
                api_key=os.environ["AI112_API_KEY"])
result = client.chat.completions.create(
    model=os.environ["AI112_MODEL"],
    messages=[{"role": "user",
               "content": "Как проверить сайт до запуска?"}]
)
print(result.choices[0].message.content)`,
  JavaScript: `import OpenAI from "openai";
const client = new OpenAI({
  baseURL: "${window.location.origin}/v1",
  apiKey: process.env.AI112_API_KEY
});
const result = await client.chat.completions.create({
  model: process.env.AI112_MODEL,
  messages: [{ role: "user",
    content: "Как проверить сайт до запуска?" }]
});
console.log(result.choices[0].message.content);`
};
