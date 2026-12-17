import { tool } from "langchain";
import * as z from 'zod'
import { resolve_work_path } from "./paths.ts";
import fs from 'node:fs'
import { writeFile } from "node:fs/promises";

export const write_file_tool = tool(
    async({ input_path ,content }) : Promise<string>=>{
        
        if(!input_path){
            return "Path is required";
        }

        // check content here first for html tags, md etc.

        let base_path : string;
        try {
            base_path = resolve_work_path(input_path)
        } catch (err) {
            return JSON.stringify({"error" : `${input_path} escapes working directory`});
        }

        if(!fs.existsSync(base_path))
            return JSON.stringify({"error" : `${input_path} does not exists`});
        if(!fs.statSync(base_path).isFile())
            return JSON.stringify({"error" : `${input_path} is not a file`})

        await writeFile(base_path,content,{encoding : 'utf-8'})
        
        return `Written to ${input_path} file completely`;

    },
    {
        name : "write_file",
        description : "Write content to the file",
        schema : z.object({
            input_path : z.string().describe("The path of the file to write"),
            content : z.string().describe("Content to write in file")
        })
    }
)