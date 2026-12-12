import path from "node:path";
import os from "node:os";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Project paths
export const PROJECT_ROOT = path.resolve(__dirname, "../../..");

export const PROMPTS_DIR = path.join(PROJECT_ROOT, "prompts");

export const DEFAULT_WORKSPACE_DIR = path.join(PROJECT_ROOT, "workspace");

export const AGENT_NAME = "Coding Agent";

export const MAX_MODELS_CALL_PER_RUN = Number.parseInt(
    process.env.MAX_MODELS_CALL_PER_RUN ?? "10", 10
)

export const MAX_READ_BYTES = Number.parseInt(
    process.env.MAX_READ_BYTES ?? "100000", 10
)

export const get_workspace_dir = (): string => {
    const override = (process.env.WORKSPACE_DIR ?? "").trim();

    if(override){
        const expandedPath = override.startsWith("~/")
            ? path.join(os.homedir(), override.slice(2))
            : override;

        return path.resolve(expandedPath);

    }

    return path.resolve(DEFAULT_WORKSPACE_DIR)
}

console.log("Project Root:", PROJECT_ROOT);