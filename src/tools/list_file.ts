import { tool } from "langchain";
import fs from 'fs';
import * as z from 'zod';
import { resolve_work_path } from "./paths.ts";
import { readdir } from 'node:fs/promises'


export const list_files_tool = tool(
    async (input_path:string)=>{

        let base_path : string;
        try {
            base_path = resolve_work_path(input_path);
        } catch (err : any) {
            return JSON.stringify({"error" : `${input_path} escapes working directory`});
        }
        

        if(!fs.existsSync(base_path))
            return JSON.stringify({"error" : `${input_path} does not exists`});
        if(!fs.statSync(base_path).isDirectory())
            return JSON.stringify({"error" : `${input_path} is not a directory`})
        

        let result : string[];

        result = await readdir(base_path,{recursive : true});
        return JSON.stringify(result);
    }
    ,
    {
        name : 'list_files',
        description : 'List the files in a directory',
        schema : z.object({
            path : z.string().describe('The path of the directory to list')
        })
    }
)