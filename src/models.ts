import dotenv from "dotenv";
import { ChatGroq } from "@langchain/groq";

dotenv.config();

interface Provider {
    readonly name: string;
    readonly envVar: string;
    readonly isFree: boolean;
    readonly baseUrl: string | null;
    readonly model: string;
}

const PROVIDERS: Provider[] = [
    {
        "name": "OpenAI",
        "envVar": "OPENAI_API_KEY",
        "isFree": false,
        "baseUrl": null,
        "model": "gpt-4o"
    }
]

export function select_provider(){
    for(const provider of PROVIDERS){   
        const apiKey = process.env[provider.envVar];
        if(apiKey){
            return provider;
        }
    }

    throw new Error("No Provider found");
}

export function build_chat_model() : {model : ChatGroq, provider : Provider}{
    const provider = select_provider();

    const kwargs : {
        model : string;
        apiKey : string;
        configuration ?: {
            baseURL : string
        }
    } = {
        "model" : provider.model,
        "apiKey" : provider.envVar
    }

    if (provider.baseUrl !== null) {
        kwargs.configuration = {
            baseURL: provider.baseUrl,
        };
    }

    return {
        model : new ChatGroq(kwargs),
        provider
    }
}