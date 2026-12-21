import { addDoc, collection, doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore"
import { db } from "../firebase"

// A small deterministic hash keeps notification IDs compact and stable across retries.
export const buildNotificationId = (namespace, parts = []) => {
  const input = [namespace, ...parts]
    .map((part) => String(part ?? "").trim().toLowerCase())
    .join("|")

  let hash1 = 0x811c9dc5
  let hash2 = 0x9e3779b9

  for (let index = 0; index < input.length; index += 1) {
    const code = input.charCodeAt(index)
    hash1 = Math.imul(hash1 ^ code, 16777619)
    hash2 = Math.imul(hash2 ^ code, 2246822519)
  }

  return `${namespace}-${(hash1 >>> 0).toString(36)}-${(hash2 >>> 0).toString(36)}`
}

export const sendStudentNotification = async ({
  studentEmail,
  studentId = "",
  studentFirestoreId = "",
  studentName = "",
  branch = "",
  className = "",
  stream = "",
  title,
  message,
  type = "General",
  idempotencyKey = "",
}) => {
  if (!studentEmail || !title || !message) return

  const normalizedEmail = String(studentEmail).toLowerCase().trim()
  const notificationId = buildNotificationId("student", [
    idempotencyKey,
    normalizedEmail,
    type,
    branch,
    className,
    stream,
  ])
  const notificationRef = doc(db, "notifications", notificationId)

  // Preserve read state if the same event is retried after an initial successful write.
  const existing = await getDoc(notificationRef)
  if (existing.exists()) return notificationId

  await setDoc(notificationRef, {
    notificationId,
    idempotencyKey: idempotencyKey || "",
    title,
    message,
    type,
    branch,
    studentEmail: normalizedEmail,
    studentId,
    studentFirestoreId,
    studentName,
    className,
    stream,
    status: "Published",
    read: false,
    createdAt: serverTimestamp(),
    date: new Date().toLocaleDateString(),
  })

  return notificationId
}

export const sendAdminNotification = async ({
  studentEmail = "",
  studentId = "",
  studentFirestoreId = "",
  studentName = "",
  branch = "",
  title,
  message,
  type = "General",
  idempotencyKey = "",
}) => {
  if (!title || !message) return

  const normalizedEmail = studentEmail ? String(studentEmail).toLowerCase().trim() : ""
  const notificationId = buildNotificationId("admin", [
    idempotencyKey,
    normalizedEmail,
    type,
    branch,
  ])
  const notificationRef = doc(db, "adminNotifications", notificationId)

  const existing = await getDoc(notificationRef)
  if (existing.exists()) return notificationId

  await setDoc(notificationRef, {
    notificationId,
    idempotencyKey: idempotencyKey || "",
    title,
    message,
    type,
    branch,
    studentEmail: normalizedEmail,
    studentId,
    studentFirestoreId,
    studentName,
    status: "New",
    read: false,
    createdAt: serverTimestamp(),
    date: new Date().toLocaleDateString(),
  })

  return notificationId
}
