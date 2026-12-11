#!/usr/bin/env node

import { randomBytes, scryptSync } from "node:crypto";
import readline from "node:readline";

const SCRYPT_PREFIX = "scrypt";
const KEY_LENGTH = 64;

function generateHash(password) {
  const salt = randomBytes(16);
  const derived = scryptSync(password, salt, KEY_LENGTH);
  return `${SCRYPT_PREFIX}$${salt.toString("hex")}$${derived.toString("hex")}`;
}

function promptHiddenTTY(promptText) {
  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    const stdout = process.stdout;
    let value = "";

    stdout.write(promptText);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === "\u0003") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.removeListener("data", onData);
          stdout.write("\n");
          reject(new Error("Input cancelled."));
          return;
        }

        if (ch === "\r" || ch === "\n") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.removeListener("data", onData);
          stdout.write("\n");
          resolve(value);
          return;
        }

        if (ch === "\u007f" || ch === "\b") {
          if (value.length > 0) {
            value = value.slice(0, -1);
          }
          continue;
        }

        // Ignore control characters other than handled keys
        if (ch.charCodeAt(0) < 32) {
          continue;
        }

        value += ch;
      }
    };

    stdin.on("data", onData);
  });
}

async function readTwoHiddenLinesFromPipe() {
  const rl = readline.createInterface({
    input: process.stdin,
    terminal: false,
  });

  const lines = [];
  for await (const line of rl) {
    lines.push(line);
    if (lines.length >= 2) {
      rl.close();
      break;
    }
  }
  return [lines[0] ?? "", lines[1] ?? ""];
}

async function main() {
  let password = "";
  let confirmation = "";

  try {
    if (process.stdin.isTTY) {
      password = await promptHiddenTTY("Enter new website password: ");
      confirmation = await promptHiddenTTY("Confirm new website password: ");
    } else {
      [password, confirmation] = await readTwoHiddenLinesFromPipe();
    }
  } catch (err) {
    console.error(err instanceof Error ? err.message : "Input cancelled.");
    process.exit(1);
  }

  if (!password || password.length < 8) {
    console.error(
      "Error: Password must be at least 8 characters long.",
    );
    process.exit(1);
  }

  if (password !== confirmation) {
    console.error("Error: Passwords do not match. No hash was generated.");
    process.exit(1);
  }

  const passwordHash = generateHash(password);
  const sessionSecret = randomBytes(32).toString("hex");

  console.log(
    "\nAdd these values to Vercel Environment Variables (or .env.local for local production-mode testing):\n",
  );
  console.log(`SITE_PASSWORD_HASH=${passwordHash}`);
  console.log(`SESSION_SECRET=${sessionSecret}`);
  console.log(
    "\nRedeploy in Vercel after updating environment variables. Updating SITE_PASSWORD_HASH automatically invalidates all existing sessions.\n",
  );
}

main();
