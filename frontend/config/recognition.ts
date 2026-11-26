// TODO: Replace all placeholder ratings, source names, and badge labels below
// with verified, approved analyst recognition and certification data before launch.

export interface RecognitionBadgeSlot {
  id: string;
  label: string;
  category: string;
  isPlaceholder: true;
}

export interface RecognitionConfig {
  heading: string;
  subtitle: string;
  ratingBlock: {
    scorePlaceholder: string; // TODO: replace with verified rating
    scaleLabel: string;
    sourceName: string; // TODO: replace with verified review platform
    reviewCountPlaceholder: string; // TODO: replace with verified count
    isPlaceholder: true;
  };
  badges: RecognitionBadgeSlot[];
}

export const RECOGNITION_CONFIG: RecognitionConfig = {
  heading: "Rated by users. Recognized by the industry.",
  subtitle: "Analyst recognition, user ratings, and industry certifications.",
  ratingBlock: {
    scorePlaceholder: "TODO: -- / 5.0",
    scaleLabel: "Pending verified customer rating",
    sourceName: "TODO: Review Platform Source",
    reviewCountPlaceholder: "TODO: N verified reviews",
    isPlaceholder: true,
  },
  badges: [
    {
      id: "badge-slot-1",
      label: "TODO: Industry Badge 01",
      category: "Analyst Recognition",
      isPlaceholder: true,
    },
    {
      id: "badge-slot-2",
      label: "TODO: Certification Slot 02",
      category: "Security Compliance",
      isPlaceholder: true,
    },
    {
      id: "badge-slot-3",
      label: "TODO: User Rating Badge 03",
      category: "Peer Reviews",
      isPlaceholder: true,
    },
    {
      id: "badge-slot-4",
      label: "TODO: Ecosystem Badge 04",
      category: "Partner Verification",
      isPlaceholder: true,
    },
  ],
};
