import { Button } from "@/components/ui/button";
import { Sidebar, SidebarContent, SidebarHeader } from "@/components/ui/sidebar";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { ChevronLeft } from "lucide-react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import PlayerAccordion from "@/components/custom_ui/PlayerAccordion";
import { useEffect, useState } from "react";
import Loader from "@/components/custom_ui/Loader";
import api from "@/lib/api";
import { useAuth } from "@/lib/AuthContext";

export default function PlayerSidebar() {
  const { currentPlayer, setCurrentPlayer} = useAuth();
  const { courseId, lectureId } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const getPlayerData = async () => {
      setLoading(true);

      try {
        const { data } = await api.get(`/student/player/${courseId}/${lectureId}`);
        setCurrentPlayer(data.playerData);
      } catch {
        navigate("/not-found");
      } finally {
        setLoading(false);
      }
    }

    getPlayerData();
  }, [courseId, lectureId])

  if (loading) return <Loader />;

  return (
    <Sidebar>
      <SidebarHeader className="gradient-color">
        <Link to="/my-enrollments">
          <Button size="sm" variant="link" className="px-0"><ChevronLeft /> Back to Courses Page</Button>
        </Link>
        <h1 className="text-xl text-blue-700 font-semibold px-1 mb-3">{currentPlayer?.courseTitle}</h1>
        <Progress value={currentPlayer?.progressPercentage} className="w-full rounded-full px-1 mb-5">
          <ProgressLabel>Completed</ProgressLabel>
          <ProgressValue />
        </Progress>
      </SidebarHeader>

      <SidebarContent>
        <PlayerAccordion courseUnits={currentPlayer?.units} courseId={courseId} lectureId={lectureId} />
      </SidebarContent>
    </Sidebar>
  )
}
