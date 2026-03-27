import { io, Socket } from 'socket.io-client'

let socket: Socket | null = null

export function getSocket(): Socket {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:4000', {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })
  }
  return socket
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

// Room events
export const joinRoom = (roomId: string, userId: string) => {
  const s = getSocket()
  s.emit('join_room', { roomId, userId })
}

export const leaveRoom = (roomId: string, userId: string) => {
  const s = getSocket()
  s.emit('leave_room', { roomId, userId })
}

// Chat events
export const sendMessage = (roomId: string, userId: string, message: string) => {
  const s = getSocket()
  s.emit('send_message', { roomId, userId, message })
}

// Code sync events
export const syncCode = (roomId: string, userId: string, code: string, language: string) => {
  const s = getSocket()
  s.emit('sync_code', { roomId, userId, code, language })
}

// Whiteboard events
export const syncWhiteboard = (roomId: string, userId: string, data: any) => {
  const s = getSocket()
  s.emit('sync_whiteboard', { roomId, userId, data })
}

// Timer events
export const startTimer = (roomId: string, duration: number) => {
  const s = getSocket()
  s.emit('start_timer', { roomId, duration })
}

export const stopTimer = (roomId: string) => {
  const s = getSocket()
  s.emit('stop_timer', { roomId })
}
