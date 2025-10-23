import express, { type Express } from "express";
import fs from "fs";
import path from "path";
import { type Server } from "http";
import { nanoid } from "nanoid";
import { fileURLToPath } from 'url';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

export async function setupVite(app: Express, server: Server) {
  // We'll simplify this for now since we're having issues with Vite imports
  // In a production environment, you would properly configure Vite
  app.use(express.static(path.resolve(__dirname, "..", "client")));
  
  app.use((req: any, res: any, next: any) => {
    // If the request is for an API route, let it continue to the next middleware
    if (req.path.startsWith('/api/')) {
      return next();
    }
    // For all other routes, serve the client
    (async () => {
      try {
        const clientTemplate = path.resolve(
          __dirname,
          "..",
          "client",
          "index.html",
        );
        
        let template = await fs.promises.readFile(clientTemplate, "utf-8");
        template = template.replace(
          `src="/src/main.tsx"`,
          `src="/src/main.tsx?v=${nanoid()}"`,
        );
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e) {
        console.error("Error serving client:", e);
        res.status(500).send("Error serving client");
      }
    })();
  });
}

export function serveStatic(app: Express) {
  console.log("serveStatic called");
  const distPath = path.resolve(__dirname, "..", "dist", "public");

  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  // Serve static files
  app.use(express.static(distPath));
  console.log("Static files middleware registered");

  // Only serve index.html for non-API routes
  app.use((req: any, res: any, next: any) => {
    console.log("Catch-all middleware called with path:", req.path);
    console.log("Full URL:", req.url);
    console.log("Method:", req.method);
    console.log("Headers:", req.headers);
    // If the request is for an API route, let it continue to the next middleware
    if (req.path.startsWith('/api/')) {
      console.log("API route detected, continuing to next middleware");
      return next();
    }
    console.log("Non-API route detected, serving index.html");
    // For all other routes, serve index.html
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}