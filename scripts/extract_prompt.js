const fs = require('fs');
const readline = require('readline');

async function extractPrompt() {
  const filePath = 'C:/Users/anshi/.gemini/antigravity/brain/d2efd83e-403e-4874-892d-fba78ef789f7/.system_generated/logs/transcript_full.jsonl';
  const fileStream = fs.createReadStream(filePath);
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  for await (const line of rl) {
    if (line.includes('"step_index":4113') || line.includes('"step_index": 4113')) {
      const data = JSON.parse(line);
      fs.writeFileSync('scratch_master_prompt.txt', data.content, 'utf8');
      console.log('Saved prompt. Length:', data.content.length);
      break;
    }
  }
}
extractPrompt();
