// src/app/lesson-details/page.jsx
"use client";

import React, { useRef, useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationDropdown from "@/components/Notifications";
import LessonNotes from "@/components/LessonNotes";
import LessonQuestions from "@/components/LessonQuestions";
import Profilebutton from "@/components/Profilebutton";

const tabs = ["Details", "Summary", "My Notes", "Ask Question"];

const progressItems = [
  {
    icon: "/icons/hand.png",
    title: "Lesson Content Read",
    completed: true,
  },
  {
    icon: "/icons/vedio.png",
    title: "Video Watched (67%)",
    completed: false,
  },
  {
    icon: "/icons/resource.png",
    title: "Resources Reviewed",
    completed: true,
  },
  {
    icon: "/icons/notes.png",
    title: "Personal Notes Added",
    completed: false,
  },
];

const learningObjectives = [
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
];

const lessonSummary = [
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
];

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

const SectionTitle = ({ children }) => {
  return (
    <h2 className="border-l-[3px] border-[#A76B3C] pl-[9px] text-[28px] font-[500] leading-none text-[#19162F]">
      {children}
    </h2>
  );
};

const SummaryListCard = ({ title, items, className = "" }) => {
  return (
    <div className={`rounded-[16px] bg-white px-[34px] py-[32px] shadow-sm ${className}`}>
      <SectionTitle>{title}</SectionTitle>

      <ol className="mt-[30px] list-decimal space-y-[20px] pl-[28px] text-[15px] font-[400] leading-[20px] text-[#A7A2AB]">
        {items.map((item, index) => (
          <li key={index} className="pl-[6px] marker:text-[#A7A2AB]">
            {item}
          </li>
        ))}
      </ol>
    </div>
  );
};

const SummaryContent = () => {
  return (
    <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-[minmax(0,1.36fr)_minmax(0,0.95fr)]">
      <section>
        <div className="min-h-[374px] rounded-[16px] bg-white px-[26px] py-[30px] shadow-sm">
          <SectionTitle>Lesson Progress</SectionTitle>

          <div className="mt-[28px] space-y-[14px]">
            {progressItems.map((item) => (
              <div
                key={item.title}
                className="flex min-h-[44px] items-center justify-between"
              >
                <div className="flex items-center gap-[20px]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6EF]">
                    <img
                      src={item.icon}
                      alt=""
                      className="h-[22px] w-[22px] object-contain"
                    />
                  </div>

                  <p className="text-[17px] font-[400] leading-none text-[#A7A2AB]">
                    {item.title}
                  </p>
                </div>

                {item.completed ? (
                  <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#39D39F]">
                    <img
                      src="/icons/tick.png"
                      alt=""
                      className="h-[15px] w-[15px] object-contain"
                    />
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
              <span>40%</span>
            </div>

            <div className="h-[10px] overflow-hidden rounded-full bg-[#FFF4D8]">
              <div className="h-full w-[40%] rounded-full bg-[#A76B3C]" />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-[20px]">
        <SummaryListCard
          title="Learning Objectives"
          items={learningObjectives}
          className="min-h-[302px]"
        />

        <SummaryListCard
          title="Lesson Summary"
          items={lessonSummary}
          className="min-h-[302px]"
        />
      </section>
    </div>
  );
};

const DetailsContent = ({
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
}) => {
  return (
    <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-[700px_minmax(0,1fr)]">
      <section className="space-y-[20px]">
        <div className="h-[305px] w-full overflow-hidden rounded-[16px] bg-white shadow-sm">
          <img
            src="/lesson-hero.png"
            alt="Lesson"
            className="h-full w-full object-fill object-center"
          />
        </div>

        <div className="overflow-hidden rounded-[16px] bg-white shadow-sm">
          <div
            ref={videoWrapperRef}
            className="relative h-[255px] overflow-hidden rounded-t-[16px] bg-[#19162F]"
          >
            <video
              ref={videoRef}
              poster="/lesson-video.png"
              className="h-full w-full object-cover object-center"
              onClick={handlePlayPause}
              onTimeUpdate={(event) =>
                setCurrentTime(event.currentTarget.currentTime)
              }
              onLoadedMetadata={(event) =>
                setDuration(event.currentTarget.duration)
              }
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            >
              <source src="/videos/lesson-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <div className="pointer-events-none absolute inset-0 bg-black/35" />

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
                ▶
              </button>
            )}

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 to-transparent px-[22px] pb-[16px] pt-[58px]">
              <button
                type="button"
                onClick={handleSeek}
                className="mb-[12px] block h-[3px] w-full rounded-full bg-white/35"
                aria-label="Seek video"
              >
                <span
                  className="block h-full rounded-full bg-white"
                  style={{ width: `${progress}%` }}
                />
              </button>

              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-[18px] text-[18px]">
                  <button
                    type="button"
                    onClick={handlePlayPause}
                    className="leading-none"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? "Ⅱ" : "▶"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSkip(-10)}
                    className="leading-none"
                    aria-label="Back 10 seconds"
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSkip(10)}
                    className="leading-none"
                    aria-label="Forward 10 seconds"
                  >
                    ›
                  </button>
                </div>

                <div className="flex items-center gap-[16px] text-[12px]">
                  <span>
                    {formatTime(currentTime)} /{" "}
                    {duration > 0 ? formatTime(duration) : "1:52:32"}
                  </span>

                  <button
                    type="button"
                    onClick={handleMute}
                    className="leading-none"
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                  >
                    {isMuted ? "🔇" : "▮▮"}
                  </button>

                  <button
                    type="button"
                    onClick={handleFullScreen}
                    className="leading-none"
                    aria-label="Fullscreen video"
                  >
                    ⛶
                  </button>

                  <button type="button" className="leading-none">
                    ⋮
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex min-h-[105px] flex-col gap-3 px-[26px] py-[24px] sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-[20px] font-[500] leading-none text-[#19162F]">
                Video title here
              </h3>

              <p className="mt-[12px] max-w-[410px] text-[13px] font-[400] leading-[17px] text-[#A7A2AB]">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry.
              </p>
            </div>

            <p className="text-[13px] font-[400] leading-none text-[#A76B3C]">
              Need 80% video completed
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-[20px]">
        <div className="min-h-[312px] rounded-[16px] bg-white px-[34px] py-[32px] shadow-sm">
          <SectionTitle>Introduction</SectionTitle>

          <div className="mt-[26px] space-y-[22px] text-[15px] font-[400] leading-[20px] text-[#A7A2AB]">
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since 1966. Lorem Ipsum is simply dummy text of the
              printing and typesetting industry. Lorem Ipsum is simply dummy
              text of the printing and typesetting industry. Lorem Ipsum has
              been the industry&apos;s standard dummy text ever since 1966.
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p>

            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since 1966. Lorem Ipsum is simply dummy text of the
              printing and typesetting industry.
            </p>
          </div>
        </div>

        <div className="min-h-[220px] rounded-[16px] bg-white px-[26px] py-[22px] shadow-sm">
          <div className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="border-l-[3px] border-[#A76B3C] pl-[9px] text-[24px] font-[500] leading-none text-[#19162F]">
              PDF
            </h2>

            <div className="flex items-center gap-[8px]">
              <button
                type="button"
                className="h-[32px] rounded-full bg-[#A76B3C] px-[34px] text-[12px] font-[600] text-white"
              >
                Download
              </button>

              <button
                type="button"
                className="h-[32px] rounded-full border border-[#D8CFC7] bg-white px-[34px] text-[12px] font-[500] text-[#19162F]"
              >
                View PDF
              </button>
            </div>
          </div>

          <div className="rounded-[10px] bg-[#FFF6EF] px-[34px] py-[12px]">
            <img
              src="/pdf-preview.png"
              alt="PDF preview"
              className="mx-auto h-[130px] w-full max-w-[380px] object-contain"
            />
          </div>
        </div>

        <div className="min-h-[108px] rounded-[16px] bg-white px-[26px] py-[22px] shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="border-l-[3px] border-[#A76B3C] pl-[9px] text-[24px] font-[500] leading-none text-[#19162F]">
                Worksheet
              </h2>

              <p className="mt-[20px] text-[13px] font-[400] leading-[17px] text-[#A7A2AB]">
                Confidence Self-Assessment · 2 pages
                <br />
                Complete after watching the video
              </p>
            </div>

            <button
              type="button"
              className="h-[34px] rounded-full border border-[#D8CFC7] bg-white px-[34px] text-[13px] font-[500] text-[#A76B3C]"
            >
              Download
            </button>
          </div>
        </div>

        <div className="flex min-h-[96px] flex-col gap-4 rounded-[16px] bg-[#A76B3C] px-[28px] py-[24px] shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-[16px] font-semibold leading-none text-white">
              Need help with this lesson?
            </h3>

            <p className="mt-[10px] text-[13px] font-[400] leading-[17px] text-white/85">
              Your AI coach can explain, summarize,
              <br />
              and guide you.
            </p>
          </div>

          <button
            type="button"
            className="flex h-[34px] w-[108px] items-center justify-between rounded-full bg-white px-[18px] text-[18px] font-[600] text-[#A76B3C]"
          >
            Ask
            <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full border border-[#D8CFC7]">
              <img
                src="/icons/arrow-up-right.png"
                alt=""
                className="h-[10px] w-[10px] object-contain"
              />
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const watchedPercentage = Math.max(30, Math.round(progress));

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
    const nextTime = Math.max(
      0,
      Math.min((clickX / rect.width) * duration, duration)
    );

    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleSkip = (seconds) => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.currentTime = Math.max(
      0,
      Math.min(
        video.currentTime + seconds,
        duration || video.currentTime + seconds
      )
    );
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
    <div
      className="min-h-screen bg-[#F8EFE8]"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Sidebar />

      <div className="min-h-screen lg:ml-[245px]">
        <main className="px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <header className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
            <p className="text-base font-[500] mt-3.5 leading-[22px] text-[#7C6A9A] sm:text-[18px]">
              Good Morning Sarah ☀️
            </p>

            <h1 className="text-xl font-[600] leading-[30px] text-[#A46532] sm:text-[24px]">
              Grade 2 Student
            </h1>
          </div>

            <div className="flex items-center gap-3 self-end sm:self-auto">
              <NotificationDropdown />
              <Profilebutton />
            </div>
          </header>

          <div className="mb-[24px] flex min-h-[56px] flex-col gap-4 rounded-[24px] border border-[#D8CFC7] bg-transparent px-[24px] py-3 sm:flex-row sm:items-center sm:justify-between sm:px-[30px] sm:py-0">
            <h2 className="text-[22px] font-[500] leading-none text-[#19162F]">
              Lesson Detail
            </h2>

            <div className="flex flex-wrap items-center gap-[10px]">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`h-[32px] rounded-full px-[26px] text-[12px] font-[500] shadow-sm transition ${
                    activeTab === tab
                      ? "bg-[#A76B3C] text-white"
                      : "border border-[#E2D8CF] bg-white text-[#19162F]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {activeTab === "Summary" ? (
            <SummaryContent />
          ) : activeTab === "My Notes" ? (
            <LessonNotes />
          ) : activeTab === "Ask Question" ? (
            <LessonQuestions />
          ) : (
            <DetailsContent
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
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default LessonDetailsPage;