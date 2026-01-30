// firebase.js
// Using firebase v10 modular SDK

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  updateDoc,
  doc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {
  getStorage,
  ref as storageRef,
  uploadBytesResumable,
  getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// Firebase config (ใช้ config ของคุณ)
const firebaseConfig = {
  apiKey: "AIzaSyBULvpjQrKUm7-oNEJpsTef_ZxKeVOHzzA",
  authDomain: "roti-25574.firebaseapp.com",
  projectId: "roti-25574",
  storageBucket: "roti-25574.appspot.com",
  messagingSenderId: "535908448877",
  appId: "1:535908448877:web:a926ed21140cc91fc1dd64"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Admin email (แก้เป็นอีเมลแอดมินของคุณ)
export const adminEmail = "admin@gmail.com";

// Auth helpers
export async function registerUser(email, password) {
  return await createUserWithEmailAndPassword(auth, email, password);
}
export async function loginUser(email, password) {
  return await signInWithEmailAndPassword(auth, email, password);
}
export async function logoutUser() {
  return await signOut(auth);
}

// Menu helpers
export async function getMenuItems() {
  const snap = await getDocs(collection(db, "menu"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function addMenuItem(name, price) {
  return await addDoc(collection(db, "menu"), { name, price: Number(price), createdAt: serverTimestamp() });
}

// New: add menu with image + progress callback
export async function addMenuItemWithImage(name, price, file, onProgress = ()=>{}) {
  let imageUrl = "";
  if (file) {
    const path = `menu/${Date.now()}_${file.name.replace(/\s+/g,'_')}`;
    const r = storageRef(storage, path);
    const uploadTask = uploadBytesResumable(r, file);

    await new Promise((resolve, reject) => {
      uploadTask.on('state_changed',
        (snapshot) => {
          const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          try { onProgress(pct); } catch(e){ /* ignore */ }
        },
        (error) => reject(error),
        async () => {
          try {
            imageUrl = await getDownloadURL(uploadTask.snapshot.ref);
            resolve();
          } catch (e) { reject(e); }
        }
      );
    });
  }

  const docRef = await addDoc(collection(db, "menu"), {
    name,
    price: Number(price),
    imageUrl,
    createdAt: serverTimestamp()
  });
  return docRef.id;
}

// New: delete menu item by id
export async function deleteMenuItem(id) {
  return await deleteDoc(doc(db, "menu", id));
}

// Orders helpers
export async function placeOrder(user, orderData) {
  const payload = {
    userId: user.uid,
    userEmail: user.email,
    userName: user.displayName || user.email,
    ...orderData,
    status: "รอตรวจสอบการชำระเงิน",
    createdAt: serverTimestamp()
  };
  const ref = await addDoc(collection(db, "orders"), payload);
  return ref.id;
}

export async function getOrderById(id) {
  const d = await getDoc(doc(db, "orders", id));
  if (!d.exists()) return null;
  return { id: d.id, ...d.data() };
}

export async function updateOrderStatus(id, status) {
  return await updateDoc(doc(db, "orders", id), { status });
}

export async function deleteOrderById(id) {
  return await deleteDoc(doc(db, "orders", id));
}

export async function getAllOrders() {
  const snap = await getDocs(collection(db, "orders"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getOrdersForUser(uid) {
  const q = query(collection(db, "orders"), where("userId", "==", uid), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// onAuthStateChanged kept for pages to use
onAuthStateChanged(auth, (user) => {});