import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth, db } from "../services/firebase"
import { collection, addDoc } from "firebase/firestore"

export async function register() {
  const user = await createUserWithEmailAndPassword(
    auth,
    "email@email.com",
    "123456"
  )

  console.log(user)
}

export async function createUser() {
  await addDoc(collection(db, "users"), {
    name: "Matheus",
    createdAt: new Date()
  })
}