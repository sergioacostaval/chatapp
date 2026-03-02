// SocketContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import {io} from "socket.io-client";

const SocketContext = createContext(null);

export const SocketProvider = ({children }) => {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        // Variable d'env Vercel OU fallback local
        const SERVER_URL =
            import.meta.env.VITE_SERVER_URL || "http://localhost:5000";

        const newSocket = io(SERVER_URL);
        setSocket(newSocket);

        return () => {
            newSocket.close();
        };
        }, []);
    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};

export const useSocket = () => {
    return useContext(SocketContext);
};