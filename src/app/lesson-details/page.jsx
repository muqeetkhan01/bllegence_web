// src/app/lesson-details/page.jsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import LessonNotes from "@/components/LessonNotes";
import LessonQuestions from "@/components/LessonQuestions";
import Profilebutton from "@/components/Profilebutton";
import { fetchModule } from "@/lib/modules";
import { useLearningData } from "@/lib/useLearningData";

const tabs = ["Details", "Summary", "My Notes", "Ask Question"];

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

const splitLines = (value) =>
  String(value || "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

const SectionTitle = ({ children }) => {
  return (
    <h2 className="border-l-[3px] border-[#A76B3C] pl-[9px] text-[28px] font-[500] leading-none text-[#19162F]">
      {children}
    </h2>
  );
};

const SummaryListCard = ({ title, items, emptyText, className = "" }) => {
  return (
    <div className={`rounded-[16px] bg-white px-[34px] py-[32px] shadow-sm ${className}`}>
      <SectionTitle>{title}</SectionTitle>

      {items.length ? (
        <ol className="mt-[30px] list-decimal space-y-[20px] pl-[28px] text-[15px] font-[400] leading-[20px] text-[#A7A2AB]">
          {items.map((item, index) => (
            <li key={`${item}-${index}`} className="pl-[6px] marker:text-[#A7A2AB]">
              {item}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-[30px] text-[15px] font-[400] leading-[20px] text-[#A7A2AB]">
          {emptyText}
        </p>
      )}
    </div>
  );
};

const SummaryContent = ({ module, lesson, watchedPercentage }) => {
  const objectives = module?.learningObjectives || [];
  const summary = [
    ...splitLines(lesson?.textContent),
    ...splitLines(lesson?.activity),
  ].slice(0, 6);
  const progressItems = [
    {
      icon: "/icons/hand.png",
      title: lesson?.textContent ? "Lesson content added" : "Lesson content pending",
      completed: Boolean(lesson?.textContent),
    },
    {
      icon: "/icons/vedio.png",
      title: lesson?.videoUrl ? `Video watched (${watchedPercentage}%)` : "Video not uploaded",
      completed: lesson?.videoUrl ? watchedPercentage >= Number(lesson?.requiresVideoPercent || 80) : false,
    },
    {
      icon: "/icons/resource.png",
      title: lesson?.documentUrl ? "Resource available" : "Resource not uploaded",
      completed: Boolean(lesson?.documentUrl),
    },
    {
      icon: "/icons/notes.png",
      title: "Personal notes",
      completed: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-[minmax(0,1.36fr)_minmax(0,0.95fr)]">
      <section>
        <div className="min-h-[374px] rounded-[16px] bg-white px-[26px] py-[30px] shadow-sm">
          <SectionTitle>Lesson Progress</SectionTitle>

          <div className="mt-[28px] space-y-[14px]">
            {progressItems.map((item) => (
              <div key={item.title} className="flex min-h-[44px] items-center justify-between">
                <div className="flex items-center gap-[20px]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6EF]">
                    <img src={item.icon} alt="" className="h-[22px] w-[22px] object-contain" />
                  </div>

                  <p className="text-[17px] font-[400] leading-none text-[#A7A2AB]">
                    {item.title}
                  </p>
                </div>

                {item.completed ? (
                  <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#39D39F]">
                    <img src="/icons/tick.png" alt="" className="h-[15px] w-[15px] object-contain" />
                  </div>
                ) : (
                  <div className="h-[34px] w-[34px] shrink-0 rounded-full border border-[#DED9D3] bg-white" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-[28px]">
            <div className="mb-[12px] flex items-center justify-between text-[12px] font-[400] leading-none text-[#A76B3C]">
              <span>Lesson Complete</span>
              <span>{watchedPercentage}%</span>
            </div>

            <div className="h-[10px] overflow-hidden rounded-full bg-[#FFF4D8]">
              <div className="h-full rounded-full bg-[#A76B3C]" style={{ width: `${watchedPercentage}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-[20px]">
        <SummaryListCard
          title="Learning Objectives"
          items={objectives}
          emptyText="No learning objectives have been added to this module yet."
          className="min-h-[302px]"
        />

        <SummaryListCard
          title="Lesson Summary"
          items={summary}
          emptyText="No lesson summary has been added yet."
          className="min-h-[302px]"
        />
      </section>
    </div>
  );
};

const LoadingPanel = ({ message }) => (
  <div className="rounded-[20px] bg-white px-6 py-10 text-center shadow-sm">
    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#F3E6DA] border-t-[#A76B3C]" />
    <p className="text-[14px] font-semibold text-[#7C6A9A]">{message}</p>
  </div>
);

const DocumentResourceCard = ({ lesson }) => {
  const documentUrl = lesson?.documentUrl;
  const externalResource = lesson?.externalResource;
  const hasResource = Boolean(documentUrl || externalResource);

  return (
    <div className="min-h-[220px] rounded-[16px] bg-white px-[26px] py-[22px] shadow-sm">
      <div className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="border-l-[3px] border-[#A76B3C] pl-[9px] text-[24px] font-[500] leading-none text-[#19162F]">
          Resources
        </h2>

        {hasResource ? (
          <div className="flex flex-wrap items-center gap-[8px]">
            {documentUrl ? (
              <>
                <a
                  href={documentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-[34px] items-center rounded-full bg-[#A76B3C] px-[26px] text-[12px] font-[600] text-white transition hover:bg-[#91582e]"
                >
                  Open PDF
                </a>
                <a
                  href={documentUrl}
                  download
                  className="flex h-[34px] items-center rounded-full border border-[#D8CFC7] bg-white px-[26px] text-[12px] font-[500] text-[#19162F] transition hover:border-[#A76B3C]"
                >
                  Download
                </a>
              </>
            ) : null}

            {externalResource ? (
              <a
                href={externalResource}
                target="_blank"
                rel="noreferrer"
                className="flex h-[34px] items-center rounded-full border border-[#D8CFC7] bg-white px-[26px] text-[12px] font-[500] text-[#A76B3C] transition hover:border-[#A76B3C]"
              >
                Open Link
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      {documentUrl ? (
        <div className="overflow-hidden rounded-[14px] border border-[#EFE4DA] bg-[#FFF6EF]">
          <iframe
            title={`${lesson?.title || "Lesson"} PDF`}
            src={documentUrl}
            className="h-[360px] w-full bg-white"
          />
        </div>
      ) : (
        <div className="rounded-[14px] bg-[#FFF6EF] px-[34px] py-[32px] text-center">
          <p className="text-[14px] font-semibold text-[#A76B3C]">
            No PDF uploaded for this lesson yet.
          </p>
          {externalResource ? (
            <p className="mt-2 text-[13px] font-[500] text-[#7C6A9A]">
              An external resource link is available above.
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
};

const DetailsContent = ({
  module,
  lesson,
  videoRef,
  videoWrapperRef,
  isPlaying,
  isMuted,
  currentTime,
  duration,
  progress,
  watchedPercentage,
  handlePlayPause,
  handleSeek,
  handleSkip,
  handleMute,
  handleFullScreen,
  setCurrentTime,
  setDuration,
  setIsPlaying,
  setVideoError,
  videoError,
}) => {
  const heroImage = lesson?.imageUrl || module?.coverImageUrl;
  const contentBlocks = [
    lesson?.description,
    lesson?.textContent,
    lesson?.activity ? `Activity: ${lesson.activity}` : "",
    lesson?.externalResource ? `External resource: ${lesson.externalResource}` : "",
  ].filter(Boolean);
  const requiredPercent = Number(lesson?.requiresVideoPercent || 80);

  return (
    <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-[700px_minmax(0,1fr)]">
      <section className="space-y-[20px]">
        <div className="h-[305px] w-full overflow-hidden rounded-[16px] bg-white shadow-sm">
          {heroImage ? (
            <img src={heroImage} alt={lesson?.title || "Lesson"} className="h-full w-full object-cover object-center" />
          ) : (
            <div className="flex h-full items-center justify-center px-6 text-center text-[15px] font-semibold text-[#A7A2AB]">
              No lesson image uploaded yet.
            </div>
          )}
        </div>

        <div className="overflow-hidden rounded-[16px] bg-white shadow-sm">
          <div ref={videoWrapperRef} className="relative h-[255px] overflow-hidden rounded-t-[16px] bg-[#19162F]">
            {lesson?.videoUrl ? (
              <>
                <video
                  ref={videoRef}
                  className="h-full w-full object-cover object-center"
                  onClick={handlePlayPause}
                  onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
                  onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onError={() => setVideoError(true)}
                >
                  <source src={lesson.videoUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                <div className="pointer-events-none absolute inset-0 bg-black/35" />

                {videoError ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#19162F] px-6 text-center text-[15px] font-semibold text-white/85">
                    Video could not be loaded. Check the uploaded Firebase Storage file access.
                  </div>
                ) : null}

                <span className="absolute left-[24px] top-[14px] rounded-full bg-[#FFFAEF] px-[28px] py-[8px] text-[16px] font-[500] leading-none text-[#A76B3C]">
                  {watchedPercentage}% Watched
                </span>

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handlePlayPause}
                    className="absolute left-1/2 top-1/2 flex h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[25px] text-[#A76B3C] shadow-md"
                    aria-label="Play video"
                  >
                    {"\u25b6"}
                  </button>
                )}

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 to-transparent px-[22px] pb-[16px] pt-[58px]">
                  <button type="button" onClick={handleSeek} className="mb-[12px] block h-[3px] w-full rounded-full bg-white/35" aria-label="Seek video">
                    <span className="block h-full rounded-full bg-white" style={{ width: `${progress}%` }} />
                  </button>

                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-[18px] text-[18px]">
                      <button type="button" onClick={handlePlayPause} className="leading-none" aria-label={isPlaying ? "Pause video" : "Play video"}>
                        {isPlaying ? "II" : "\u25b6"}
                      </button>

                      <button type="button" onClick={() => handleSkip(-10)} className="leading-none" aria-label="Back 10 seconds">
                        {"<"}
                      </button>

                      <button type="button" onClick={() => handleSkip(10)} className="leading-none" aria-label="Forward 10 seconds">
                        {">"}
                      </button>
                    </div>

                    <div className="flex items-center gap-[16px] text-[12px]">
                      <span>
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>

                      <button type="button" onClick={handleMute} className="leading-none" aria-label={isMuted ? "Unmute video" : "Mute video"}>
                        {isMuted ? "Muted" : "Audio"}
                      </button>

                      <button type="button" onClick={handleFullScreen} className="leading-none" aria-label="Fullscreen video">
                        Full
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex h-full items-center justify-center px-6 text-center text-[15px] font-semibold text-white/80">
                No video uploaded for this lesson yet.
              </div>
            )}
          </div>

          <div className="flex min-h-[105px] flex-col gap-3 px-[26px] py-[24px] sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-[20px] font-[500] leading-none text-[#19162F]">
                {lesson?.title || "Untitled lesson"}
              </h3>

              <p className="mt-[12px] max-w-[410px] text-[13px] font-[400] leading-[17px] text-[#A7A2AB]">
                {lesson?.description || module?.description || "No description added yet."}
              </p>
            </div>

            {lesson?.videoUrl ? (
              <p className="text-[13px] font-[400] leading-none text-[#A76B3C]">
                Need {requiredPercent}% video completed
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="space-y-[20px]">
        <div className="min-h-[312px] rounded-[16px] bg-white px-[34px] py-[32px] shadow-sm">
          <SectionTitle>Introduction</SectionTitle>

          <div className="mt-[26px] space-y-[22px] text-[15px] font-[400] leading-[20px] text-[#A7A2AB]">
            {contentBlocks.length ? (
              contentBlocks.map((block, index) => <p key={`${block}-${index}`}>{block}</p>)
            ) : (
              <p>No lesson content has been added yet.</p>
            )}
          </div>
        </div>

        <DocumentResourceCard lesson={lesson} />

        <div className="min-h-[108px] rounded-[16px] bg-white px-[26px] py-[22px] shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="border-l-[3px] border-[#A76B3C] pl-[9px] text-[24px] font-[500] leading-none text-[#19162F]">
                Worksheet
              </h2>

              <p className="mt-[20px] text-[13px] font-[400] leading-[17px] text-[#A7A2AB]">
                {lesson?.activity || "No worksheet instructions have been added yet."}
              </p>
            </div>

            {lesson?.documentUrl ? (
              <a href={lesson.documentUrl} target="_blank" rel="noreferrer" className="flex h-[34px] items-center rounded-full border border-[#D8CFC7] bg-white px-[34px] text-[13px] font-[500] text-[#A76B3C]">
                Open Resource
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex min-h-[96px] flex-col gap-4 rounded-[16px] bg-[#A76B3C] px-[28px] py-[24px] shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-[16px] font-semibold leading-none text-white">
              Need help with this lesson?
            </h3>

            <p className="mt-[10px] text-[13px] font-[400] leading-[17px] text-white/85">
              Your AI coach can explain, summarize, and guide you.
            </p>
          </div>

          <button type="button" className="flex h-[34px] w-[108px] items-center justify-between rounded-full bg-white px-[18px] text-[18px] font-[600] text-[#A76B3C]">
            Ask
            <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border border-[#D8CFC7]">
              <img src="/icons/arrow-up-right.png" alt="" className="h-[10px] w-[10px] object-contain" />
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};

const LessonDetailsPage = () => {
  const videoRef = useRef(null);
  const videoWrapperRef = useRef(null);

  const [activeTab, setActiveTab] = useState("Details");
  const [module, setModule] = useState(null);
  const [lesson, setLesson] = useState(null);
  const [status, setStatus] = useState({ type: "loading", message: "Loading lesson..." });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const learning = useLearningData();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const moduleId = params.get("moduleId");
    const lessonId = params.get("lessonId");

    const applyModule = (item) => {
      const selectedLesson =
        item?.lessons?.find((entry) => entry.id === lessonId) || item?.lessons?.[0] || null;
      setModule(item);
      setLesson(selectedLesson);
      setStatus({
        type: item && selectedLesson ? "ready" : "error",
        message: item && selectedLesson ? "" : "Lesson was not found.",
      });
      setVideoError(false);
    };

    if (!moduleId) {
      if (learning.activeModule) {
        applyModule(learning.activeModule);
        return;
      }

      if (learning.status.type === "loading") {
        setStatus({ type: "loading", message: "Loading assigned lesson..." });
        return;
      }

      setStatus({
        type: "error",
        message: learning.status.message || "No assigned lesson was found.",
      });
      return;
    }

    fetchModule(moduleId)
      .then(applyModule)
      .catch((error) => setStatus({ type: "error", message: error.message || "Unable to load lesson." }));
  }, [learning.activeModule, learning.status.message, learning.status.type]);

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const watchedPercentage = Math.round(progress);

  const handlePlayPause = async () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      await video.play();
      setIsPlaying(true);
      return;
    }

    video.pause();
    setIsPlaying(false);
  };

  const handleSeek = (event) => {
    const video = videoRef.current;

    if (!video || duration <= 0) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const nextTime = Math.max(0, Math.min((clickX / rect.width) * duration, duration));

    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleSkip = (seconds) => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.currentTime = Math.max(0, Math.min(video.currentTime + seconds, duration || video.currentTime + seconds));
  };

  const handleMute = () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleFullScreen = async () => {
    const wrapper = videoWrapperRef.current;

    if (!wrapper) {
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await wrapper.requestFullscreen();
  };

  return (
    <div className="min-h-screen bg-[#F8EFE8]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      <Sidebar />

      <div className="min-h-screen lg:ml-[245px]">
        <main className="px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="mt-3.5 text-base font-[500] leading-[22px] text-[#7C6A9A] sm:text-[18px]">
                Good Morning {learning.greetingName}
              </p>

              <h1 className="text-xl font-[600] leading-[30px] text-[#A46532] sm:text-[24px]">
                {learning.gradeLabel || "Student"}
              </h1>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <NotificationDropdown />
              <Profilebutton />
            </div>
          </header>

          <div className="mb-[24px] flex min-h-[56px] flex-col gap-4 rounded-[24px] border border-[#D8CFC7] bg-transparent px-[24px] py-3 sm:flex-row sm:items-center sm:justify-between sm:px-[30px] sm:py-0">
            <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
              {lesson?.title || "Lesson Detail"}
            </h2>

            <div className="flex flex-wrap items-center gap-[10px]">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`h-[32px] rounded-full px-[26px] text-[12px] font-[500] shadow-sm transition ${
                    activeTab === tab ? "bg-[#A76B3C] text-white" : "border border-[#E2D8CF] bg-white text-[#19162F]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {status.type === "loading" ? (
            <LoadingPanel message={status.message} />
          ) : status.message ? (
            <div className="rounded-[20px] bg-white px-6 py-5 text-[14px] font-semibold text-[#A7442F]">
              {status.message}
            </div>
          ) : activeTab === "Summary" ? (
            <SummaryContent module={module} lesson={lesson} watchedPercentage={watchedPercentage} />
          ) : activeTab === "My Notes" ? (
            <LessonNotes />
          ) : activeTab === "Ask Question" ? (
            <LessonQuestions />
          ) : (
            <DetailsContent
              module={module}
              lesson={lesson}
              videoRef={videoRef}
              videoWrapperRef={videoWrapperRef}
              isPlaying={isPlaying}
              isMuted={isMuted}
              currentTime={currentTime}
              duration={duration}
              progress={progress}
              watchedPercentage={watchedPercentage}
              handlePlayPause={handlePlayPause}
              handleSeek={handleSeek}
              handleSkip={handleSkip}
              handleMute={handleMute}
              handleFullScreen={handleFullScreen}
              setCurrentTime={setCurrentTime}
              setDuration={setDuration}
              setIsPlaying={setIsPlaying}
              setVideoError={setVideoError}
              videoError={videoError}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default LessonDetailsPage;
