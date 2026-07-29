import { initializeApp } from "firebase/app";
import { initializeFirestore, doc, setDoc, getDoc, collection, getDocs } from "firebase/firestore";
import { Student, Progress } from "./types";

const firebaseConfig = {
  apiKey: "AIzaSyApDwLkkaMrLAos4Lv5Qm9bw2lqT3ZC16Y",
  authDomain: "gen-lang-client-0087932740.firebaseapp.com",
  projectId: "gen-lang-client-0087932740",
  appId: "1:411090691900:web:a7a2358fcebba153fda039",
};

const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom database ID from firebase-applet-config
const db = initializeFirestore(app, {}, "ai-studio-remixmissionpowe-b643a3be-9bb4-44cb-9c4e-4f546a2c4ebb");

export { db };

// Helper to generate a standardized ID for a student
export function getStudentId(name: string, className: string): string {
  return `${className.trim().replace(/\s+/g, "-")}_${name.trim().toLowerCase().replace(/\s+/g, "-")}`;
}

// Save or update student progress
export async function saveStudentProgress(student: Student, progress: Progress) {
  try {
    const studentId = getStudentId(student.name, student.className);
    const studentDocRef = doc(db, "students", studentId);
    await setDoc(studentDocRef, {
      student,
      progress,
      lastUpdated: new Date().toISOString()
    }, { merge: true });
    console.log("Progress successfully saved to Firestore!");
  } catch (error) {
    console.error("Error saving progress to Firestore: ", error);
  }
}

// Get student progress by name and class
export async function getStudentProgress(name: string, className: string): Promise<{ student: Student; progress: Progress } | null> {
  try {
    const studentId = getStudentId(name, className);
    const studentDocRef = doc(db, "students", studentId);
    const docSnap = await getDoc(studentDocRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        student: data.student as Student,
        progress: data.progress as Progress
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching progress from Firestore: ", error);
    return null;
  }
}

// Fetch leaderboard of top students/players
export async function getAllStudents(): Promise<{ student: Student; progress: Progress; lastUpdated: string }[]> {
  try {
    const colRef = collection(db, "students");
    const snapshot = await getDocs(colRef);
    const list: any[] = [];
    snapshot.forEach((doc) => {
      list.push(doc.data());
    });
    return list;
  } catch (error) {
    console.error("Error fetching all students: ", error);
    return [];
  }
}
