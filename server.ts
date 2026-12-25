import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import AdmZip from "adm-zip";
import { exec } from "child_process";
import { promisify } from "util";

const execPromise = promisify(exec);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Route to download the SOURCE code
  app.get("/api/download-source", (req, res) => {
    console.log("Source ZIP request received");
    try {
      const zip = new AdmZip();
      const rootDir = process.cwd();
      const folderName = "Fairies_Dreams_Fantasy_Adventure_Collection";
      
      const items = fs.readdirSync(rootDir);
      console.log(`Found ${items.length} items in root`);
      
      items.forEach(item => {
        const fullPath = path.join(rootDir, item);
        const stats = fs.statSync(fullPath);
        
        if (['node_modules', 'dist', '.git', '.env', '.env.local'].includes(item)) {
          return;
        }
        
        if (stats.isDirectory()) {
          console.log(`Adding folder: ${item}`);
          zip.addLocalFolder(fullPath, path.join(folderName, item));
        } else {
          console.log(`Adding file: ${item}`);
          zip.addLocalFile(fullPath, folderName);
        }
      });

      const buffer = zip.toBuffer();
      console.log(`ZIP generated, size: ${buffer.length} bytes`);
      
      res.set({
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename=${folderName}_Source.zip`,
        "Content-Length": buffer.length,
      });
      
      res.send(buffer);
    } catch (error) {
      console.error("Source Zip error:", error);
      res.status(500).send(`Failed to generate source zip: ${error instanceof Error ? error.message : String(error)}`);
    }
  });

  // API Route to BUILD and download the PRODUCTION version
  app.get("/api/download-production", async (req, res) => {
    console.log("Production ZIP request received");
    try {
      console.log("Starting production build...");
      // Use npx vite build directly to be safer
      await execPromise("npx vite build");
      console.log("Build completed successfully");
      
      const zip = new AdmZip();
      const distPath = path.join(process.cwd(), 'dist');
      const folderName = "Fairies_Dreams_Fantasy_Adventure_Collection";

      if (!fs.existsSync(distPath)) {
        console.error("Dist folder missing after build!");
        throw new Error("Build failed: dist folder not found");
      }

      console.log("Adding dist folder to ZIP");
      zip.addLocalFolder(distPath, folderName);

      const buffer = zip.toBuffer();
      console.log(`Production ZIP generated, size: ${buffer.length} bytes`);
      
      res.set({
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename=${folderName}.zip`,
        "Content-Length": buffer.length,
      });
      
      res.send(buffer);
    } catch (error) {
      console.error("Production Build/Zip error:", error);
      res.status(500).send(`Failed to generate production build: ${error instanceof Error ? error.message : String(error)}`);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
