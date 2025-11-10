import { drizzle } from "drizzle-orm/mysql2";
import bcrypt from "bcryptjs";
import { users, grades, classes, schedules, assignments, exams } from "./drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

async function seed() {
  try {
    console.log("🌱 Starting database seeding...");

    // Hash passwords
    const studentPassword = await bcrypt.hash("password123", 10);
    const teacherPassword = await bcrypt.hash("password123", 10);
    const adminPassword = await bcrypt.hash("password123", 10);
    const directorPassword = await bcrypt.hash("password123", 10);

    // Create grades
    console.log("📚 Creating grades...");
    const gradeResult = await db.insert(grades).values([
      { name: "الصف الأول الثانوي", level: 1, description: "المرحلة الأولى من الثانوية العامة" },
      { name: "الصف الثاني الثانوي", level: 2, description: "المرحلة الثانية من الثانوية العامة" },
      { name: "الصف الثالث الثانوي", level: 3, description: "المرحلة الثالثة من الثانوية العامة" },
    ]);

    // Create users
    console.log("👥 Creating users...");
    await db.insert(users).values([
      {
        openId: "student-1",
        email: "ahmed@almashaeel.edu.sa",
        password: studentPassword,
        name: "أحمد محمد العلي",
        phone: "0501234567",
        role: "student",
        gradeId: 1,
        isActive: true,
      },
      {
        openId: "teacher-1",
        email: "almashaeel.edu.sa@خالد",
        password: teacherPassword,
        name: "خالد احمد السالمي",
        phone: "0502345678",
        role: "teacher",
        isActive: true,
      },
      {
        openId: "admin-1",
        email: "admin@almashaeel.edu.sa",
        password: adminPassword,
        name: "عبدالله محمد الإدريسي",
        phone: "0503456789",
        role: "director",
        isActive: true,
      },
      {
        openId: "teacher-2",
        email: "teacher2@almashaeel.edu.sa",
        password: teacherPassword,
        name: "فاطمة أحمد الشمري",
        phone: "0504567890",
        role: "teacher",
        isActive: true,
      },
      {
        openId: "student-2",
        email: "student2@almashaeel.edu.sa",
        password: studentPassword,
        name: "سارة علي الدوسري",
        phone: "0505678901",
        role: "student",
        gradeId: 1,
        isActive: true,
      },
      {
        openId: "admin-2",
        email: "admin2@almashaeel.edu.sa",
        password: adminPassword,
        name: "محمد سالم العتيبي",
        phone: "0506789012",
        role: "admin",
        isActive: true,
      },
    ]);

    console.log("✅ Database seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
