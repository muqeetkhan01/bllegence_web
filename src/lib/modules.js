import { onAuthStateChanged } from "firebase/auth";
import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { auth, db } from "@/lib/auth/firebaseClient";

function cleanArray(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => item !== null && item !== undefined && String(item).trim() !== "");
}

function normalizeLesson(lesson, index) {
  const title = lesson?.title || lesson?.name || lesson?.lessonTitle || `Lesson ${index + 1}`;

  return {
    id: lesson?.id || lesson?.lessonId || `lesson-${index + 1}`,
    ...lesson,
    title,
    description: lesson?.description || lesson?.summary || "",
    displayOrder: Number(lesson?.displayOrder || lesson?.order || index + 1),
    duration: lesson?.duration || lesson?.estimatedTime || lesson?.time || "",
    videoUrl: lesson?.videoUrl || lesson?.videoURL || lesson?.mediaUrl || "",
    documentUrl: lesson?.documentUrl || lesson?.pdfUrl || lesson?.resourceUrl || "",
    imageUrl: lesson?.imageUrl || lesson?.coverImageUrl || "",
    textContent: lesson?.textContent || lesson?.content || lesson?.body || "",
    activity: lesson?.activity || lesson?.worksheet || "",
    externalResource: lesson?.externalResource || lesson?.resourceLink || "",
  };
}

function normalizeQuestion(question, index, quiz = {}) {
  const rawOptions = Array.isArray(question?.options)
    ? question.options.filter(Boolean)
    : cleanArray(String(question?.options || "").split("\n"));
  const options = rawOptions
    .map((option, optionIndex) => {
      if (typeof option === "string") {
        return { id: String.fromCharCode(65 + optionIndex), label: option };
      }
      return {
        id: option?.id || String.fromCharCode(65 + optionIndex),
        label: option?.label || option?.text || option?.value || "",
      };
    })
    .filter((option) => option.label);
  const correctOptionIndexes = Array.isArray(question?.correctOptionIndexes)
    ? question.correctOptionIndexes.map(Number).filter((item) => Number.isFinite(item))
    : [];
  const correctOptionIds = Array.isArray(question?.correctOptionIds)
    ? question.correctOptionIds
    : correctOptionIndexes
        .map((item) => options[item]?.id)
        .filter(Boolean);

  return {
    id: question?.id || `question-${index + 1}`,
    ...question,
    question: question?.question || question?.prompt || question?.title || `Question ${index + 1}`,
    prompt: question?.prompt || question?.question || question?.title || `Question ${index + 1}`,
    type: question?.type || "singleChoice",
    options,
    correctOptionIndexes,
    correctOptionIds,
    explanation: question?.explanation || "",
    category: question?.category || "Module",
    points: Number(question?.points || 1),
    displayOrder: Number(question?.displayOrder || index + 1),
    quizId: question?.quizId || quiz.id || "",
    quizTitle: question?.quizTitle || quiz.title || "",
  };
}

function normalizeQuiz(quiz, index) {
  const questions = Array.isArray(quiz?.questions)
    ? quiz.questions
        .map((question, questionIndex) => normalizeQuestion(question, questionIndex, quiz))
        .sort((left, right) => Number(left.displayOrder || 0) - Number(right.displayOrder || 0))
    : [];

  return {
    id: quiz?.id || `quiz-${index + 1}`,
    ...quiz,
    title: quiz?.title || quiz?.name || `Quiz ${index + 1}`,
    description: quiz?.description || "",
    duration: quiz?.duration || "",
    displayOrder: Number(quiz?.displayOrder || index + 1),
    passingScore: Number(quiz?.passingScore || 70),
    lessonId: quiz?.lessonId || "",
    questions,
    questionCount: quiz?.questionCount || questions.length,
  };
}

function normalizeModule(id, data) {
  const lessons = Array.isArray(data.lessons)
    ? data.lessons.map(normalizeLesson).sort(
        (left, right) => Number(left.displayOrder || 0) - Number(right.displayOrder || 0)
      )
    : [];
  const quizzes = Array.isArray(data.quizzes)
    ? data.quizzes
        .map(normalizeQuiz)
        .filter((quiz) => quiz.title)
        .sort((left, right) => Number(left.displayOrder || 0) - Number(right.displayOrder || 0))
    : [];
  const legacyQuestions = !quizzes.length && Array.isArray(data.quizQuestions)
    ? data.quizQuestions.map((question, index) =>
        normalizeQuestion(question, index, { id: `${id}-quiz`, title: `${data.title || "Module"} Quiz` })
      )
    : [];
  const quizQuestions = quizzes.length
    ? quizzes.flatMap((quiz) => quiz.questions)
    : legacyQuestions;

  return {
    id,
    ...data,
    title: data.title || data.name || "Untitled module",
    description: data.description || data.summary || "",
    coverImageUrl: data.coverImageUrl || data.imageUrl || data.thumbnailUrl || "",
    estimatedTime: data.estimatedTime || data.duration || data.time || "-",
    courseDuration: data.courseDuration || data.programLength || "",
    level: data.level || data.difficulty || "",
    learningObjectives: cleanArray(data.learningObjectives || data.objectives),
    outcomes: cleanArray(data.outcomes),
    prerequisites: cleanArray(data.prerequisites),
    lessons,
    quizzes: quizzes.length
      ? quizzes
      : legacyQuestions.length
        ? [{ id: `${id}-quiz`, title: `${data.title || "Module"} Quiz`, questions: legacyQuestions, questionCount: legacyQuestions.length }]
        : [],
    quizQuestions,
    lessonCount: data.lessonCount || lessons.length,
    quizCount: data.quizCount || quizzes.length || (legacyQuestions.length ? 1 : 0),
    questionCount: data.questionCount || quizQuestions.length,
  };
}

export async function fetchPublishedModules() {
  const user = await resolveCurrentUser();
  const profile = user ? await fetchUserProfile(user.uid) : null;
  return fetchPublishedModulesForProfile(profile);
}

export async function fetchPublishedModulesForProfile(profile) {
  if (!profile) return [];

  const assignedModuleIds = await fetchAssignedModuleIds(profile);
  if (!assignedModuleIds.size) return [];

  const moduleSnapshot = await getDocs(collection(db, "modules"));

  return moduleSnapshot.docs
    .map((item) => normalizeModule(item.id, item.data()))
    .filter((item) => assignedModuleIds.has(item.id))
    .filter((item) => (item.status || "published") === "published")
    .sort((left, right) => Number(left.displayOrder || 0) - Number(right.displayOrder || 0));
}

export async function fetchModule(moduleId) {
  if (!moduleId) return null;
  const snapshot = await getDoc(doc(db, "modules", moduleId));
  if (!snapshot.exists()) return null;
  return normalizeModule(snapshot.id, snapshot.data());
}

async function resolveCurrentUser() {
  if (auth.currentUser) return auth.currentUser;

  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
}

export async function fetchUserProfile(uid) {
  if (!uid) return null;
  const snapshot = await getDoc(doc(db, "users", uid));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function fetchStudentProfile(studentId) {
  if (!studentId) return null;
  const snapshot = await getDoc(doc(db, "students", studentId));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function fetchParentChildren(parentProfile) {
  if (!parentProfile?.id && !parentProfile?.uid) return [];

  const directIds = Array.isArray(parentProfile.studentIds) ? parentProfile.studentIds.filter(Boolean) : [];
  const linkSnapshot = await getDocs(
    query(collection(db, "parentStudentLinks"), where("parentId", "==", parentProfile.id || parentProfile.uid))
  ).catch(() => ({ docs: [] }));

  const linkedIds = linkSnapshot.docs
    .map((item) => item.data()?.studentId)
    .filter(Boolean);

  const studentIds = [...new Set([...directIds, ...linkedIds])];
  if (!studentIds.length) return [];

  const students = await Promise.all(studentIds.map((studentId) => fetchStudentProfile(studentId)));
  return students
    .filter(Boolean)
    .sort((left, right) => String(left.fullName || left.name || "").localeCompare(String(right.fullName || right.name || "")));
}

async function fetchAssignedModuleIds(profile) {
  if (profile.role === "student" && profile.studentType === "individual") {
    const snapshot = await getDocs(
      query(collection(db, "individualModuleAssignments"), where("studentId", "==", profile.id))
    );
    return new Set(
      snapshot.docs
        .map((item) => item.data())
        .filter((item) => (item.availability || "published") === "published")
        .map((item) => item.moduleId)
    );
  }

  if (!profile.schoolId) return new Set();

  const assignmentSnapshot = await getDocs(
    query(collection(db, "moduleAssignments"), where("schoolId", "==", profile.schoolId))
  );
  const profileGradeIds = new Set(
    [
      profile.gradeId,
      ...(Array.isArray(profile.gradeIds) ? profile.gradeIds : []),
    ].filter(Boolean)
  );
  const assignments = assignmentSnapshot.docs
    .map((item) => item.data())
    .filter((item) => (item.availability || "published") === "published")
    .filter((item) => {
      if (!profileGradeIds.size || !Array.isArray(item.gradeIds) || !item.gradeIds.length) {
        return false;
      }
      return item.gradeIds.some((gradeId) => profileGradeIds.has(gradeId));
    });

  return new Set(assignments.map((item) => item.moduleId));
}
