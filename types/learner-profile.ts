// Mirrors LearnerProfile / UpdateLearnerProfileDto, confirmed from
// GET /docs-json. Much smaller shape than the tutor profile - only
// learningInterests and learningGoals are editable.

export interface LearnerProfileFull {
  id: string;
  userId: string;
  learningInterests: string[];
  learningGoals: string;
  savedTutorIds: string[];
  communityIds: string[];
  completedCourseIds: string[];
}

export interface UpdateLearnerProfilePayload {
  learningInterests?: string[];
  learningGoals?: string;
}