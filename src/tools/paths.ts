import path from "node:path"
import { get_workspace_dir } from "../config/config.ts";
import { mkdirSync } from "node:fs";

let BLOCKED_PATH_PATTERNS = [
    ".env",
    ".env.*",
    ".pem",
    ".key",
    ".secret",
    ".git",
    ".git/**",
    "*.log",
    "*.p12"
]

export function normalize_path(input_path: string) : string {
    const normalized_path = input_path.replaceAll(path.win32.sep, path.posix.sep);
    if(normalized_path.startsWith("./")) {
        return normalized_path.slice(2);
    }
    return normalized_path;
}

export function is_path_blocked(input_path: string) : boolean {
    let normalized = normalize_path(input_path);
    for(let pattern of BLOCKED_PATH_PATTERNS) {
        if(normalized.includes(pattern)) {
            return true;
        }
    }
    return false;
}

export function resolve_work_path(input_path: string) : string {
    let work_dir = get_workspace_dir();
    mkdirSync(work_dir, { recursive: true });

    // workspace_dir, input_path => 
    // E:/ai_engineering/coding_agent/workspace/project1
    let candidate_path = path.resolve(work_dir, input_path);
    const relative_path = path.relative(work_dir, candidate_path);
    if (
        relative_path === ".." ||
        relative_path.startsWith(`..${path.sep}`) ||
        path.isAbsolute(relative_path)
    ) {
        throw new Error("Path escapes working directory");
    }
    
    return candidate_path;
}