// prepare a simple function that can help us to inject HITL to any agent in langchain

import { humanInTheLoopMiddleware, type AgentMiddleware} from "langchain";


export function build_hitl_middleware() : AgentMiddleware {
    return humanInTheLoopMiddleware({
        interruptOn : {
            read_file : false,
            list_file : false,
            write_file : {
                allowedDecisions : ['approve','reject'],
                description : 'write or overwrite a file on disk'
            },
            edit_file : {
                allowedDecisions : ['approve','edit','reject'],
                description : 'Edit an existing file on the disk'
            }
        },
        descriptionPrefix : 'coding agent needs your permission to move ahead'
    })
}