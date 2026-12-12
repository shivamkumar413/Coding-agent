import {
    AIMessage,
    ToolMessage,
} from "@langchain/core/messages";
import { type BaseMessage } from "@langchain/core/messages";



export function user_input(text: string): { role: "user"; content: string } {
    return {
        role: "user",
        content: text,
    };
}

export function last_ai_text(messages : BaseMessage[]): string  {
    for (const message of [...messages].reverse()) {
        if(!(message instanceof AIMessage)) continue;

        if(message.tool_calls?.length) continue;

        const content = message.content;

        if (typeof content === "string") {
            return content;
        }

        if(Array.isArray(content)){
            const parts = content.filter(
                (block): block is { type: "text"; text: string } => 
                    typeof block === "object" &&
                    block !== null &&
                    "type" in block &&
                    block.type === "text" &&
                    "text" in block &&
                    typeof block.text === "string"
            ).map(block => block.text);

            return parts.filter(Boolean).join("\n");
        }

    }

    return "";
}

export function last_tool_text(messages : BaseMessage[]): string  {

    for (const message of [...messages].reverse()) {
        if(message instanceof ToolMessage){
            const content = message.content;

            return typeof content === "string" 
                ? content 
                : JSON.stringify(content);
        }
    }

    return "";
}




