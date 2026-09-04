"use client";

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { USER_ROLES } from "@/lib/auth/constants.mjs";
import { fetchParentChildren, fetchPublishedModulesForProfile } from "@/lib/modules";

const SELECTED_CHILD_KEY = "selectedParentStudentId";

function cleanName(profile) {
  return profile?.fullName || profile?.name || profile?.displayName || profile?.email || "Student";
}

function gradeLabel(profile) {
  if (!profile) return "";
  if (profile.studentType === "individual") return "Individual Student";
  return [profile.gradeName || profile.grade || "Student", profile.schoolName || ""].filter(Boolean).join(" · ");
}

function moduleProgress(module) {
  const value = Number(module?.progressPercent ?? module?.completionPercentage ?? module?.progress ?? 0);
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function moduleNumber(module, index) {
  return String(module?.displayOrder || index + 1).padStart(2, "0");
}

function statsForModules(modules) {
  const total = modules.length;
  const completed = modules.filter((module) => moduleProgress(module) >= 100).length;
  const scored = modules
    .map((module) => Number(module.scorePercent ?? module.averageScore ?? module.score ?? 0))
    .filter((score) => Number.isFinite(score) && score > 0);
  const averageScore = scored.length
    ? Math.round(scored.reduce((sum, score) => sum + score, 0) / scored.length)
    : 0;

  return [
    { value: `${completed}/${total}`, label: "Completed", icon: "/icons/book.png" },
    { value: `${averageScore}%`, label: "Avg Score", icon: "/icons/star.png" },
    { value: total ? `${total}` : "0", label: "Assigned", icon: "/icons/modules.png" },
  ];
}

export function useLearningData() {
  const { profile, isAuthLoading, authError } = useAuth();
  const [children, setChildren] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState("");
  const [modules, setModules] = useState([]);
  const [status, setStatus] = useState({ type: "loading", message: "Loading your data..." });

  const isParent = profile?.role === USER_ROLES.PARENT;

  useEffect(() => {
    let cancelled = false;

    async function loadChildren() {
      if (!isParent || !profile) {
        setChildren([]);
        setSelectedChildId("");
        return;
      }

      const items = await fetchParentChildren(profile);
      if (cancelled) return;

      setChildren(items);
      const cachedId = typeof window !== "undefined" ? localStorage.getItem(SELECTED_CHILD_KEY) : "";
      const nextSelected = items.some((child) => child.id === cachedId) ? cachedId : items[0]?.id || "";
      setSelectedChildId(nextSelected);
      if (nextSelected && typeof window !== "undefined") {
        localStorage.setItem(SELECTED_CHILD_KEY, nextSelected);
      }
    }

    loadChildren().catch(() => {
      if (!cancelled) {
        setChildren([]);
        setSelectedChildId("");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isParent, profile]);

  const selectedChild = useMemo(
    () => children.find((child) => child.id === selectedChildId) || null,
    [children, selectedChildId]
  );

  const learningProfile = isParent ? selectedChild : profile;

  useEffect(() => {
    let cancelled = false;

    async function loadModules() {
      if (isAuthLoading) return;
      if (authError) {
        setStatus({ type: "error", message: authError });
        return;
      }
      if (!profile) {
        setStatus({ type: "error", message: "Sign in again to load your account." });
        return;
      }
      if (isParent && !learningProfile) {
        setModules([]);
        setStatus({
          type: "empty",
          message: children.length ? "Select a child to view assigned modules." : "No linked children were found.",
        });
        return;
      }

      setStatus({ type: "loading", message: "Loading assigned modules..." });
      const items = await fetchPublishedModulesForProfile(learningProfile);
      if (cancelled) return;

      setModules(items);
      setStatus({
        type: items.length ? "ready" : "empty",
        message: items.length ? "" : "No modules have been assigned yet.",
      });
    }

    loadModules().catch((error) => {
      if (!cancelled) {
        setModules([]);
        setStatus({ type: "error", message: error.message || "Unable to load assigned modules." });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [authError, children.length, isAuthLoading, isParent, learningProfile, profile]);

  const activeModule = useMemo(
    () => modules.find((module) => moduleProgress(module) < 100) || modules[0] || null,
    [modules]
  );

  const setSelectedChild = (childId) => {
    setSelectedChildId(childId);
    if (typeof window !== "undefined") {
      localStorage.setItem(SELECTED_CHILD_KEY, childId);
    }
  };

  return {
    activeModule,
    children,
    displayName: cleanName(learningProfile || profile),
    greetingName: cleanName(profile),
    gradeLabel: gradeLabel(learningProfile || profile),
    isParent,
    learningProfile,
    moduleNumber,
    moduleProgress,
    modules,
    selectedChildId,
    setSelectedChild,
    stats: statsForModules(modules),
    status,
  };
}
