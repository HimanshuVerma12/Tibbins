import { useMemo, useCallback, useRef, useState } from "react";
import { WINDOW_WIDTH } from "@/constants/Global";
import { useDeleteActivityMutation, useStatusUpdateMutation } from "@/process/Api/Services/AuthController";
import { useClassActivities } from "@/process/Api/Services/ServiceController";

export const useHomeScreenLogic = () => {
  const LeftSwipeSet = useRef(new Set());
  const RightSwipeSet = useRef(new Set());
  const deletedIdsRef = useRef(new Set());

  const [swipeValues, setSwipeValues] = useState<{ [key: string]: number }>({});
  const [completedSwipes, setCompletedSwipes] = useState<{ [key: string]: boolean }>({});
  const [swipeDirections, setSwipeDirections] = useState<{ [key: string]: "left" | "right" | null }>({});

  const { data: classActivities, isLoading: isClassActivitiesLoading } = useClassActivities();
  const { mutate: statusUpdateMutate } = useStatusUpdateMutation();
  const { mutate: deleteActivityMutate} = useDeleteActivityMutation();

  const sortedActivities = useMemo(() => {
    return classActivities?.data?.slice()?.sort((a, b) => b.id - a.id);
  }, [classActivities]);
  
  const handleDeleteActivity = (activityId: string) => {
    deleteActivityMutate(activityId);
  };

  const markAsCompleted = (activityId: string) => {
    statusUpdateMutate({
      id: activityId,
      payload: { isAccepted: true },
    });
  };

  const handleSwipeValueChange = ({ key, value }: { key: any; value: any }) => {
    let direction: "left" | "right" | null = null;
    if (value > 0) direction = "right";
    else if (value < 0) direction = "left";

    setSwipeDirections((prev) => ({ ...prev, [key]: direction }));
    setSwipeValues((prev) => ({ ...prev, [key]: value }));

    const activityItem = classActivities?.data?.find((item: any) => item.id.toString() === key);

    if (value >= 120 && !LeftSwipeSet.current.has(key)) {
      if (activityItem?.isAccepted === true || activityItem?.isAccepted === "true") {
        return; 
      }

      LeftSwipeSet.current.add(key);
      if (activityItem?.id) {
        markAsCompleted(activityItem.id);
      }
    }

    if (value < 10 && LeftSwipeSet.current.has(key)) {
      LeftSwipeSet.current.delete(key);
      setCompletedSwipes({ [key]: true });
    }

    if (value <= -WINDOW_WIDTH && !RightSwipeSet.current.has(key) && !deletedIdsRef.current.has(key)) {
      RightSwipeSet.current.add(key);
      deletedIdsRef.current.add(key);
      if (activityItem?.id) {
        handleDeleteActivity(activityItem.id);
      }
    }

    if (value > -WINDOW_WIDTH / 2 && RightSwipeSet.current.has(key)) {
      RightSwipeSet.current.delete(key);
    }
  };

  const handleAnimationComplete = useCallback((itemKey: string) => {
    setCompletedSwipes((prev) => {
      const updated = { ...prev };
      delete updated[itemKey];
      return updated;
    });
  }, []);

  const draftCount =
    classActivities?.data?.filter((item) => item.isAccepted === false || item.isAccepted === "false").length || 0;

  return {
    sortedActivities,
    handleSwipeValueChange,
    swipeValues,
    completedSwipes,
    swipeDirections,
    handleAnimationComplete,
    draftCount,
    isClassActivitiesLoading,
    classActivities,
  };
};
