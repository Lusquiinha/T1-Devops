import io, { Socket } from "socket.io-client";

const API_URL: string = process.env.NEXT_PUBLIC_API_BASE_URL || "/api";
export const socket: typeof Socket = io(API_URL);