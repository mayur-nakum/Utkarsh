import { useAuth } from "@/lib/AuthContext";
import { useState } from "react";
import { PiStar, PiStarFill } from "react-icons/pi";
import api from "@/lib/api";
import Loader from "./Loader";

export default function RatingStars() {
    const { currentPlayer, setCurrentPlayer } = useAuth();
    const [hoverRating, setHoverRating] = useState(0);
    const [loading, setLoading] = useState(false);

    const handleCourseRating = async (newRating) => {
        if (newRating === currentPlayer?.courseRating) return;
        setLoading(true);

        try {
            await api.post("/student/rating", { 
                courseId: currentPlayer.courseId, 
                rating: newRating 
            });

            setCurrentPlayer(prev => ({
                ...prev,
                courseRating: newRating
            }))

        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="space-y-1">
            <p className="text-xs font-medium text-zinc-700"> Rate this course</p>

            <div onMouseLeave={() => setHoverRating(0)} className="flex items-center gap-1" >
                {Array.from({ length: 5 }, (_, index) => {
                    const starValue = index + 1;
                    return (
                        <button
                            key={starValue} 
                            onClick={() => handleCourseRating(starValue)}
                            onMouseEnter={() => setHoverRating(starValue)}
                            className="transition-transform hover:scale-110"
                        >
                            {starValue <= (hoverRating || currentPlayer?.courseRating)
                                ? <PiStarFill className="size-5.5 text-yellow-500" />
                                : <PiStar className="size-5.5 text-muted-foreground hover:text-yellow-500 transition-colors" />
                            }
                        </button>
                    );
                })}
            </div>
        </div>
    )
}
