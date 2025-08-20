import { HttpResponse } from "../models/player-model"
export const ok = async (data:any): Promise<HttpResponse> => {
    return {
        statusCode: 200,
        body: data
    }
}

export const created = async (): Promise<HttpResponse> => {
    return {
        statusCode: 201,
        body: {
            message: "Resource created successfully"
        }
    }
}

export const noContent = async (): Promise<HttpResponse> => {
    return {
        statusCode: 204,
        body: null
    }
}  

export const notFound = async (message: string): Promise<HttpResponse> => {
    return {
        statusCode: 404,
        body: { error: message }
    }
}

export const badRequest = async (message: string): Promise<HttpResponse> => {
    return {
        statusCode: 400,
        body: { error: message }
    }
}