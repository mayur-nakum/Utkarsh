import Loader from "@/components/custom_ui/Loader";
import RatingStars from "@/components/custom_ui/RatingStars";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { useAuth } from "@/lib/AuthContext"
import { useState } from "react";
import { PiChecks } from "react-icons/pi";

export default function Player() {
  const { currentPlayer, setCurrentPlayer } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleCompletedLecture = async () => {
    setLoading(true);

    try {
      await api.post("/student/progress", {
        courseId: currentPlayer.courseId,
        lectureId: currentPlayer.selectedLecture.lectureId
      });

      setCurrentPlayer(prev => ({
        ...prev,
        selectedLecture: {
          ...prev.selectedLecture,
          completed: true
        }
      }))
    } finally {
      setLoading(false);
    }
  }

  if (loading || !currentPlayer) return <Loader />;

  return (
    <div className="flex flex-col h-screen">
      <div className="flex flex-wrap items-center gap-5 border-b ps-10 pe-5 py-3">
        <RatingStars />

        <Button
          size="sm"
          onClick={handleCompletedLecture}
          className={`gap-2 ms-auto ${currentPlayer.selectedLecture.completed
            ? "!bg-green-600" : "btn-outline"}`}
          disabled={currentPlayer.selectedLecture.completed}
        >
          <PiChecks className="size-4" />
          {currentPlayer.selectedLecture.completed ? "Completed" : "Complete"}
        </Button>
      </div>

      <div className="flex-1 flex items-center p-2">
        <iframe
          className="w-full aspect-video rounded"
          src={`https://www.youtube.com/embed/${currentPlayer.selectedLecture.url.split("/").pop()}`}
          allowFullScreen
        />
      </div>
    </div>
  )
}

