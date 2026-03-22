import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Code, Loader2, Mic, Video } from "lucide-react";

export default function WaitingRoomPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-blue-800 to-indigo-900 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Avatar */}
        <Avatar className="h-24 w-24 mx-auto mb-6 border-4 border-white/20">
          <AvatarFallback className="text-2xl bg-primary-600 text-white">
            SC
          </AvatarFallback>
        </Avatar>

        {/* Greeting */}
        <h1 className="text-2xl font-bold text-white mb-2">Hi Sarah,</h1>
        <p className="text-blue-200 mb-8">
          Please wait for the interviewer to start the session
        </p>

        {/* Interview Details Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 mb-8">
          <div className="flex items-center justify-center gap-2 text-white mb-2">
            <Code className="w-5 h-5" />
            <span className="font-semibold">
              Frontend Developer Interview
            </span>
          </div>
          <p className="text-blue-200 text-sm">with Acme Inc.</p>
        </div>

        {/* Loading */}
        <div className="flex items-center justify-center gap-2 text-blue-200 mb-8">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Connecting...</span>
        </div>

        {/* Test devices button */}
        <Button
          variant="outline"
          className="bg-white/10 border-white/20 text-white hover:bg-white/20"
        >
          <Mic className="w-4 h-4 mr-2" />
          <Video className="w-4 h-4 mr-2" />
          Test Camera & Microphone
        </Button>
      </div>
    </div>
  );
}
