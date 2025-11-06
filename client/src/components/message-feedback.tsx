import { useState, useEffect } from "react";
import { ThumbsUp, ThumbsDown, Check } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface MessageFeedbackProps {
  messageId: string;
  feedbackType?: "up" | "down" | null;
  existingFeedback?: {
    id: string;
    type: "up" | "down";
    comment?: string;
    timestamp: string;
  };
  onSubmit: (args: {
    messageId: string;
    feedbackType: "up" | "down";
    comment: string;
    feedbackId?: string;
  }) => Promise<{ success: boolean; feedback_id?: string }>;
}

export default function MessageFeedback({
  messageId,
  feedbackType: initialType = null,
  existingFeedback,
  onSubmit,
}: MessageFeedbackProps) {
  const [feedbackType, setFeedbackType] = useState<"up" | "down" | null>(
    existingFeedback?.type || initialType
  );
  const [comment, setComment] = useState(existingFeedback?.comment || "");
  const [submitted, setSubmitted] = useState(false);
  const [isUpdating, setIsUpdating] = useState(!!existingFeedback);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existingFeedback) {
      setFeedbackType(existingFeedback.type);
      setComment(existingFeedback.comment || "");
      setIsUpdating(true);
    }
  }, [existingFeedback]);

  const handleThumbClick = (type: "up" | "down") => {
    if (submitted || loading) return;
    if (existingFeedback && existingFeedback.type !== type) return;

    if (open && feedbackType === type) {
      setOpen(false);
      return;
    }

    setFeedbackType(type);
    setOpen(true);
  };

  const handleSubmit = async () => {
    if (!onSubmit || !feedbackType) return;
    try {
      setLoading(true);
      const result = await onSubmit({
        messageId,
        feedbackType,
        comment,
        feedbackId: existingFeedback?.id,
      });

      if (result.success) {
        setSubmitted(true);
        setTimeout(() => setOpen(false), 1200);
        setTimeout(() => setSubmitted(false), 1600);
      }
    } catch (err) {
      console.error("Feedback error:", err);
    } finally {
      setLoading(false);
    }
  };

  const isFrozen = !!existingFeedback;

  return (
    <div className="flex items-center gap-2 mt-2">
      <Popover open={open} onOpenChange={setOpen}>
        <div className="flex items-center gap-2">
          {/* Positive feedback */}
          <PopoverTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              disabled={isFrozen && existingFeedback?.type !== "up"}
              onClick={(e) => {
                e.stopPropagation();
                handleThumbClick("up");
              }}
              className={cn(
                "h-7 w-7 rounded-full transition-all active:scale-95 focus-visible:ring-0 focus:outline-none",
                isFrozen && existingFeedback?.type !== "up"
                  ? "opacity-40 cursor-not-allowed"
                  : "",
                feedbackType === "up"
                  ? "bg-[#e6f7f1] text-[#16a34a]"
                  : "text-gray-400 hover:text-[#16a34a] hover:bg-[#e6f7f1]"
              )}
            >
              <ThumbsUp className="w-4 h-4" />
            </Button>
          </PopoverTrigger>

          {/* Negative feedback */}
          <PopoverTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              disabled={isFrozen && existingFeedback?.type !== "down"}
              onClick={(e) => {
                e.stopPropagation();
                handleThumbClick("down");
              }}
              className={cn(
                "h-7 w-7 rounded-full transition-all active:scale-95 focus-visible:ring-0 focus:outline-none",
                isFrozen && existingFeedback?.type !== "down"
                  ? "opacity-40 cursor-not-allowed"
                  : "",
                feedbackType === "down"
                  ? "bg-[#fef3f2] text-[#dc2626]"
                  : "text-gray-400 hover:text-[#dc2626] hover:bg-[#fef3f2]"
              )}
            >
              <ThumbsDown className="w-4 h-4" />
            </Button>
          </PopoverTrigger>
        </div>

        {/* Popover content */}
        <PopoverContent
          align="start"
          className="w-64 bg-white border border-gray-200 rounded-xl shadow-md p-3"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-green-600 py-2">
              <Check className="w-5 h-5 mb-1" />
              <p className="text-sm">Feedback submitted successfully!</p>
            </div>
          ) : feedbackType ? (
            <>
              <p className="text-sm text-gray-600 mb-2 text-center">
                {feedbackType === "up"
                  ? "What did you like about this response?"
                  : "How can this response be improved?"}
              </p>

              <Textarea
                placeholder={
                  feedbackType === "up"
                    ? "Add an optional comment..."
                    : "Add your comment..."
                }
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onFocus={(e) => {
                  const len = e.target.value.length;
                  e.target.setSelectionRange(len, len);
                }}
                className="text-sm"
              />

              <div className="flex justify-center mt-3">
                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-gradient-to-r from-[#47d17a] to-[#67bce4] text-white rounded-full px-4"
                >
                  {loading
                    ? "Submitting..."
                    : isUpdating
                    ? "Update Feedback"
                    : "Submit"}
                </Button>
              </div>
            </>
          ) : (
            <p className="text-sm text-gray-500 text-center py-2">
              Select Positive or Negative feedback to give feedback
            </p>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}
