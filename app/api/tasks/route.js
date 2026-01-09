import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import Task from "../../../models/Task";
import slugify from "slugify";

/* =========================
   GET ALL TASKS
========================= */
export async function GET() {
  console.log("📥 GET /api/tasks called");

  try {
    await connectDB();
    console.log("✅ Database connected (GET)");

    const tasks = await Task.find();
    console.log("📦 Tasks fetched:", tasks.length);

    return NextResponse.json(tasks);
  } catch (error) {
    console.error("❌ GET Error:", error.message);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

/* =========================
   CREATE NEW TASK
========================= */
export async function POST(req) {
  console.log("📥 POST /api/tasks called");

  try {
    await connectDB();
    console.log("✅ Database connected (POST)");

    const body = await req.json();
    console.log("📨 Request body:", body);

    const slug = slugify(body.title, { lower: true });
    console.log("🔗 Generated slug:", slug);

    // 🔍 Check for existing task
    const existingTask = await Task.findOne({ slug });
    if (existingTask) {
      console.warn("⚠️ Duplicate task found:", slug);
      return NextResponse.json(
        { error: "Task with this title already exists" },
        { status: 409 }
      );
    }

    const task = await Task.create({
      title: body.title,
      slug,
    });

    console.log("✅ Task created successfully:", task);

    return NextResponse.json(task, { status: 201 });

  } catch (error) {
    console.error("❌ POST Error:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}


