import { tool } from 'langchain';
import * as z from 'zod';
import { resolve_work_path } from './paths.ts';
import { writeFile } from 'node:fs/promises';
import fs from 'node:fs'
import { describe } from 'zod/v4/core';

export const edit_file_tool = tool(
    async ({inp_path, old_str, new_str } )=>{

        let file_path : string;
        try {   
            file_path = resolve_work_path(inp_path);
        } catch (err) {
            return JSON.stringify({"error" : `${inp_path} escapes workspace directory`});
        }

        if(!fs.existsSync(file_path))
            return JSON.stringify({"error" : `${inp_path} does not exists`});
        if(!fs.statSync(file_path).isFile())
            return JSON.stringify({"error" : `${inp_path} is not a file`})

        if(old_str === ""){
            await writeFile(file_path,new_str,{encoding : 'utf-8'});
            return `Created new file ${inp_path}`
        }

        let old_content : string;
        try {
            old_content = fs.readFileSync(file_path,'utf-8');
        } catch (error) {
            return JSON.stringify({"error" : `Fail to read file ${inp_path}`});
        }

        if(!old_content.includes(old_str)){
            return `Error : ${inp_path} does not contain ${old_str}`
        }

        let new_content = old_content.replace(old_str,new_str);
        await writeFile(file_path,new_content,'utf-8');
        return `Replaced ${old_str} with ${new_str} in ${inp_path}`;

    },
    {
        name : 'edit_file',
        description : 'Edit the content of the file',
        schema : z.object({
            inp_path : z.string().describe('Path of the file to edit'),
            old_str : z.string().describe('Part of the conteent to remove from the file'),
            new_str : z.string().describe('Part of the content to add in place of old_str')
        })
    }
)