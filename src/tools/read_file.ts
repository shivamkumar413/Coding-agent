import { tool } from "langchain";
import fs from 'fs/promises';
import * as z from 'zod';
import { resolve_work_path } from "./paths.ts";

export const read_file_tool = tool(
    async (path: string) => {
        try {
            path = resolve_work_path(path)
        } catch (err : any) {
            throw new Error(`Path escapes working directory: ${err.message}`);
        }

        try{
            const content = await fs.readFile(path, {encoding: 'utf-8'});
            return content;
        }catch(err : any){
            if (err.code === 'ENOENT') {
                return `File not found: ${path}`;
            }
            if (err.code === 'EACCES' || err.code === 'EPERM') {
                return `Permission denied: ${path}`;
            }
            
            const message = err instanceof Error ? err.message : String(err);
            return `Error reading file: ${message}`;
        }
    },

    {
        name : 'read_file',
        description : 'Read a file from disk and return its content',
        schema : z.object({
            path : z.string().describe('The path of the file to read')
        })
    }
)
